// Batch upload parsers (convex/lib/parser/parseBatch.ts) and the editor's
// checks over them (checkBatch), plus the dialog helpers (app/lib/batchImport).

import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkBatch } from "../../convex/editor";
import { parseBatchJson, parseBatchMarkdown } from "../../convex/lib/parser/parseBatch";
import type { SeedExam } from "../../convex/lib/parser/types";
import {
  countsLine,
  formatOfFile,
  importedMessage,
  sniffFormat,
  type ImportSummary,
} from "../../app/lib/batchImport";

const read = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const examMd = read("content/source/secplus-701-mock-exam.md");
const mixedMd = read("content/batch-examples/mixed.md");
const seed = JSON.parse(read("content/seed/sy0-701.json")) as SeedExam;

type Q = { kind: string; section: string; domain: string; template?: string; payload?: unknown };
const q = (item: { question: unknown }) => item.question as Q;

describe("parseBatchMarkdown", () => {
  it("reads the whole mock exam as 95 questions matching the seed", () => {
    const { items, issues } = parseBatchMarkdown(examMd);
    expect(issues).toEqual([]);
    expect(items).toHaveLength(95);
    // Same content and keys as the seed pipeline, matched by label.
    for (const s of seed.questions) {
      const label = s.kind === "pbq" ? `PBQ ${s.displayNumber}` : `Q${s.displayNumber}`;
      const item = items.find((i) => i.label === label)!;
      expect(q(item).domain, label).toBe(s.domain);
      if (s.kind === "pbq") expect(q(item).payload, label).toEqual(s.payload);
      const key = seed.answerKeys.find((k) => k.displayNumber === s.displayNumber)!;
      const { displayNumber: _n, ...rest } = key;
      expect(item.key, label).toEqual(rest);
    }
  });

  it("checks cleanly through checkBatch (points include set B)", () => {
    const result = checkBatch("markdown", examMd);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.items.reduce((s, i) => s + i.question.points, 0)).toBe(119);
  });

  it("reads explicit Template, Domain and part-kind tags", () => {
    const { items, issues } = parseBatchMarkdown(mixedMd);
    expect(issues).toEqual([]);
    expect(items.map((i) => q(i).template ?? q(i).kind)).toEqual([
      "sshLog",
      "nmap",
      "hashCheck",
      "permissions",
      "firewall",
      "mcq",
      "mcq",
      "mcq",
    ]);
    const perm = q(items[3]!).payload as { parts: { kind: string }[] };
    expect(perm.parts.map((p) => p.kind)).toEqual(["octal", "directive"]);
    expect(q(items[2]!).domain).toBe("1.0");
    // A two-option MCQ is allowed in a batch.
    expect((q(items[7]!) as unknown as { options: unknown[] }).options).toHaveLength(2);
  });

  it("parses MCQs alone, numbered from anywhere", () => {
    const md = [
      "# Part 2: Questions",
      "**40.** Pick one.",
      "- A. Yes",
      "- B. No",
      "# Part 6: Answers",
      "## Part 2 multiple-choice key",
      "| Q | Answer | Domain | Why |",
      "|---|---|---|---|",
      "| 40 | **A** | 1.0 | Because. |",
    ].join("\n");
    const { items, issues } = parseBatchMarkdown(md);
    expect(issues).toEqual([]);
    expect(items).toEqual([
      {
        label: "Q40",
        line: 2,
        question: {
          kind: "mcq",
          section: "mcq",
          domain: "1.0",
          stem: "Pick one.",
          options: [
            { id: "A", text: "Yes" },
            { id: "B", text: "No" },
          ],
          chooseCount: 1,
        },
        key: { correct: ["A"], explanation: "Because." },
      },
    ]);
  });

  it("gives a set B PBQ its set A twin's explicit domain", () => {
    const setA = mixedMd.slice(mixedMd.indexOf("# Part 1"), mixedMd.indexOf("## PBQ 2."));
    const solA = mixedMd.slice(
      mixedMd.indexOf("## Part 1 PBQ solutions"),
      mixedMd.indexOf("**PBQ 2."),
    );
    const setB = setA
      .replace("# Part 1: Performance-based questions", "# Part 4: Retake")
      .replace("## PBQ 1.", "## PBQ B1.")
      .replace("**Domain:** 4.0\n", "")
      .replace("**1a.**", "**B1a.**")
      .replace("**1b.**", "**B1b.**")
      .replace("**1c.**", "**B1c.**");
    const solB = solA
      .replace("## Part 1 PBQ solutions", "## Part 4 retake solutions")
      .replace("**PBQ 1.", "**PBQ B1.")
      .replace("Practice 1c", "Practice B1c");
    const md = `${setA}\n${setB}\n# Part 6: Answers\n\n${solA}\n${solB}`;
    const { items, issues } = parseBatchMarkdown(md);
    expect(issues).toEqual([]);
    expect(items.map((i) => [i.label, q(i).section, q(i).domain])).toEqual([
      ["PBQ 1", "pbqA", "4.0"],
      ["PBQ B1", "pbqB", "4.0"],
    ]);
  });

  it("reports what is missing, with line numbers", () => {
    const noDomain = mixedMd.replace("**Domain:** 4.0\n\nA SIEM", "A SIEM");
    const { issues } = parseBatchMarkdown(noDomain);
    expect(issues).toEqual([
      {
        line: 7,
        message: `PBQ 1: no domain; add a "**Domain:** 1.0" line or list it in the domain breakdown`,
      },
    ]);

    const noAnswers = mixedMd.slice(0, mixedMd.indexOf("# Part 6"));
    expect(parseBatchMarkdown(noAnswers).issues.map((i) => i.message)).toEqual([
      'missing "# Part 6: …" with the answers ("## Part 1 PBQ solutions…")',
      'missing "# Part 6: …" with the answers ("## Part 2 multiple-choice key…")',
    ]);

    expect(parseBatchMarkdown("# Just a title\n\nNothing here.").issues[0]!.message).toMatch(
      /^no questions found/,
    );
  });

  it("rejects an unknown part kind and a wrong count of untagged parts", () => {
    const badKind = mixedMd.replace("_(ip)_", "*(email)*");
    expect(parseBatchMarkdown(badKind).issues[0]!.message).toBe(
      'PBQ 1: unknown answer kind "email" (use ip, text, integer, octal, directive, path)',
    );
    const untagged = mixedMd.replace("_(octal)_ ", "").replace("_(directive)_ ", "");
    expect(parseBatchMarkdown(untagged).issues.map((i) => i.message)).toContain(
      "PBQ 4: expected 4 scored parts, found 2 (tag each part with *(kind)* to use a different number)",
    );
  });
});

describe("parseBatchJson", () => {
  const item = {
    question: {
      kind: "mcq",
      section: "mcq",
      domain: "1.0",
      stem: "S",
      options: [
        { id: "A", text: "a" },
        { id: "B", text: "b" },
      ],
      chooseCount: 1,
    },
    key: { correct: ["A"], explanation: "E" },
  };

  it("accepts the batch/v1 object and a bare array", () => {
    for (const text of [
      JSON.stringify({ format: "batch/v1", questions: [item] }),
      JSON.stringify([item]),
    ]) {
      const { items, issues } = parseBatchJson(text);
      expect(issues).toEqual([]);
      expect(items).toEqual([{ label: "item 1", line: null, ...item }]);
    }
  });

  it("accepts a seed file, dropping seed-only fields", () => {
    const { items, issues } = parseBatchJson(JSON.stringify(seed));
    expect(issues).toEqual([]);
    expect(items).toHaveLength(95);
    expect(Object.keys(items[0]!.question as object).sort()).toEqual(
      ["domain", "kind", "payload", "section", "stem", "template"].sort(),
    );
    expect(checkBatch("json", JSON.stringify(seed)).ok).toBe(true);
  });

  it("reports malformed files", () => {
    expect(parseBatchJson("nope").issues[0]!.message).toMatch(/^not valid JSON/);
    expect(parseBatchJson("{}").issues[0]!.message).toMatch(/expected an array of questions/);
    expect(parseBatchJson("[]").issues[0]!.message).toBe("no questions found");
    expect(parseBatchJson(JSON.stringify([{ question: {} }])).issues[0]!.message).toBe(
      'item 1: expected { "question": {…}, "key": {…} }',
    );
  });

  it("checkBatch reports shape problems per item", () => {
    const bad = [{ ...item, question: { ...item.question, domain: "9.0" } }];
    const result = checkBatch("json", JSON.stringify(bad));
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.issues[0]).toMatch(/^item 1: question/);
  });

  it("checkBatch rejects oversized files", () => {
    const result = checkBatch("json", " ".repeat(2_000_001));
    expect(result).toEqual({ ok: false, issues: ["file: must be at most 2 MB"] });
  });
});

describe("batch import dialog helpers", () => {
  it("guesses the format", () => {
    expect(formatOfFile("set.JSON")).toBe("json");
    expect(formatOfFile("set.md")).toBe("markdown");
    expect(formatOfFile("set")).toBeNull();
    expect(sniffFormat('  {"questions":[]}')).toBe("json");
    expect(sniffFormat("# Part 2: …")).toBe("markdown");
  });

  it("words the summary", () => {
    const summary: ImportSummary = {
      dryRun: false,
      added: 6,
      removed: 95,
      counts: { pbqA: 1, pbqB: 0, mcq: 5 },
      points: 8,
      byDomain: [],
      templates: [],
      displayNumbers: [],
    };
    expect(countsLine(summary.counts)).toBe("5 multiple choice · 1 PBQ in set A");
    expect(importedMessage(summary, "append")).toBe("Added 6 questions to this draft.");
    expect(importedMessage(summary, "replace")).toBe("Replaced 95 questions with 6 questions.");
  });
});
