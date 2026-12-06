// Batch uploads (editor.importBatch): Markdown or JSON → a list of
// `{ question, key }` items in the editor's save shape. Pure, no Convex
// imports. Shapes are checked again on the server (`checkValue` +
// `checkQuestion`), so the JSON reader only finds the items.
//
// SERVER-ONLY (SE-1): the items carry answer keys. Nothing under app/ may
// import this file.

import { Issues, scanLines, splitSections, type Section } from "./markdown";
import { parseMcqKey, parseMcqs, type RawMcq } from "./mcq";
import { parseDomainTable } from "./parseExam";
import {
  buildPbq,
  parsePbqPart,
  parseSolutions,
  solutionExplanation,
  type RawPbq,
  type RawSolution,
} from "./pbq";
import type { Domain, ParseIssue } from "./types";

/** One question found in an upload. `question` and `key` are unchecked. */
export type BatchItem = {
  /** "Q6", "PBQ B3", "item 4": used to prefix issues. */
  label: string;
  /** 1-based source line (Markdown), or null (JSON). */
  line: number | null;
  question: unknown;
  key: unknown;
};

export type BatchParse = { items: BatchItem[]; issues: ParseIssue[] };

/** Largest upload `importBatch` accepts, in characters. */
export const BATCH_TEXT_MAX = 2_000_000;

// ---------------------------------------------------------------------------
// Markdown
// ---------------------------------------------------------------------------

/**
 * The mock-exam Markdown layout with every part optional:
 *
 * - `# Part 1: …` PBQ set A, `# Part 4: …` PBQ set B, `# Part 2: …` MCQs.
 * - `# Part 6: …` holds the answers: `## Part 1 PBQ solutions`,
 *   `## Part 2 multiple-choice key`, `## Part 4 retake solutions` (each needed
 *   only when its questions are present) and, optionally, `## Scoring` →
 *   `### Domain breakdown`.
 * - Parts 3 and 5, the header and the oral questions are ignored.
 *
 * A PBQ may carry `**Template:** nmap` and `**Domain:** 2.0` lines; without
 * them the template follows the PBQ number (1 sshLog … 5 firewall) and the
 * domain comes from the domain breakdown (set B: its set A twin).
 */
export function parseBatchMarkdown(source: string): BatchParse {
  const issues = new Issues();
  const lines = scanLines(source, issues);
  const { sections: top } = splitSections(lines, 1);
  const parts = new Map<number, Section>();
  top.forEach((section, i) => {
    const m = /^Part (\d+):/.exec(section.title);
    if (!m) {
      if (i > 0)
        issues.add(
          section.heading.no,
          `unexpected top-level heading "# ${section.title}" (expected "# Part N: …")`,
        );
      return;
    }
    const n = Number(m[1]);
    if (parts.has(n)) issues.add(section.heading.no, `duplicate "# Part ${n}"`);
    else parts.set(n, section);
  });

  const pbqA = parts.has(1) ? parsePbqPart(parts.get(1)!.body, "A", issues) : [];
  const mcqs = parts.has(2) ? parseMcqs(parts.get(2)!.body, issues, 2) : [];
  const pbqB = parts.has(4) ? parsePbqPart(parts.get(4)!.body, "B", issues) : [];
  if (pbqA.length + mcqs.length + pbqB.length === 0) {
    if (issues.count === 0)
      issues.add(
        null,
        `no questions found: expected "# Part 1" (PBQs), "# Part 2" (multiple choice) or "# Part 4" (PBQ set B)`,
      );
    return { items: [], issues: issues.list };
  }

  // --- Part 6: answers. ----------------------------------------------------
  const p6 = parts.get(6);
  const p6sections = p6 ? splitSections(p6.body, 2).sections : [];
  const find = (prefix: string, needed: boolean) => {
    const s = p6sections.find((x) => x.title.startsWith(prefix));
    if (!s && needed)
      issues.add(
        p6?.heading.no ?? null,
        p6
          ? `Part 6: missing "## ${prefix}…" section`
          : `missing "# Part 6: …" with the answers ("## ${prefix}…")`,
      );
    return s;
  };
  const solA = find("Part 1 PBQ solutions", pbqA.length > 0);
  const keySec = find("Part 2 multiple-choice key", mcqs.length > 0);
  const solB = find("Part 4 retake solutions", pbqB.length > 0);
  const scoring = find("Scoring", false);
  const domainSec = scoring
    ? splitSections(scoring.body, 3).sections.find((s) => s.title === "Domain breakdown")
    : undefined;
  // The breakdown is only a source of domains here; its own totals are an
  // exam-level check, so its issues are dropped.
  const table = domainSec ? parseDomainTable(domainSec, new Issues()) : null;

  const items: BatchItem[] = [];

  // --- PBQs. ----------------------------------------------------------------
  const solutions = new Map<string, RawSolution>();
  for (const s of [
    ...(solA ? parseSolutions(solA.body, issues) : []),
    ...(solB ? parseSolutions(solB.body, issues) : []),
  ]) {
    if (solutions.has(s.id)) issues.add(s.line, `PBQ ${s.id}: duplicate solution`);
    else solutions.set(s.id, s);
  }
  const domainOf = (pbq: RawPbq): Domain | undefined => {
    if (pbq.domain) return pbq.domain;
    const twin = pbq.set === "B" ? pbqA.find((a) => a.number === pbq.number) : undefined;
    if (twin?.domain) return twin.domain;
    return table?.pbqs.find((p) => p.number === pbq.number)?.domain;
  };
  const addPbqs = (set: RawPbq[], section: "pbqA" | "pbqB", haveSolutions: boolean) => {
    for (const pbq of set) {
      const solution = solutions.get(pbq.id);
      solutions.delete(pbq.id);
      if (!solution) {
        if (haveSolutions) issues.add(pbq.line, `PBQ ${pbq.id}: no solution in Part 6`);
        continue;
      }
      const built = buildPbq(pbq, solution, issues);
      const domain = domainOf(pbq);
      if (!domain)
        issues.add(
          pbq.line,
          `PBQ ${pbq.id}: no domain; add a "**Domain:** 1.0" line or list it in the domain breakdown`,
        );
      if (!built || !domain) continue;
      items.push({
        label: `PBQ ${pbq.id}`,
        line: pbq.line,
        question: {
          kind: "pbq",
          section,
          domain,
          stem: pbq.title,
          template: built.template,
          payload: built.payload,
        },
        key: { parts: built.key, explanation: solutionExplanation(solution) },
      });
    }
  };
  addPbqs(pbqA, "pbqA", solA !== undefined);
  addPbqs(pbqB, "pbqB", solB !== undefined);
  for (const s of solutions.values())
    issues.add(s.line, `PBQ ${s.id} solution has no matching question`);

  // --- MCQs. ----------------------------------------------------------------
  if (keySec) addMcqs(mcqs, parseMcqKey(keySec.body, issues, keySec.heading.no), items, issues);

  return { items, issues: issues.list };
}

function addMcqs(
  mcqs: RawMcq[],
  keys: ReturnType<typeof parseMcqKey>,
  items: BatchItem[],
  issues: Issues,
) {
  const seen = new Set<number>();
  for (const q of mcqs) {
    if (seen.has(q.number)) issues.add(q.line, `Q${q.number}: duplicate question number`);
    seen.add(q.number);
  }
  const keyByNumber = new Map<number, (typeof keys)[number]>();
  for (const k of keys) {
    if (keyByNumber.has(k.number)) issues.add(k.line, `MCQ key: Q${k.number} has two rows`);
    else keyByNumber.set(k.number, k);
  }
  for (const q of mcqs) {
    const where = `Q${q.number}`;
    const key = keyByNumber.get(q.number);
    if (!key) {
      issues.add(q.line, `${where}: no row in the Part 6 key`);
      continue;
    }
    keyByNumber.delete(q.number);
    if (key.correct.length !== q.chooseCount)
      issues.add(
        key.line,
        q.chooseCount === 1
          ? `${where}: key has ${key.correct.length} answers but the question (line ${q.line}) is not marked "(Choose …)"`
          : `${where}: question (line ${q.line}) says Choose ${q.chooseCount}, key has ${key.correct.length}`,
      );
    items.push({
      label: where,
      line: q.line,
      question: {
        kind: "mcq",
        section: "mcq",
        domain: key.domain,
        stem: q.stem,
        options: q.options.map((o) => ({ id: o.id, text: o.text })),
        chooseCount: q.chooseCount,
      },
      key: { correct: key.correct, explanation: key.explanation },
    });
  }
  for (const k of keyByNumber.values()) issues.add(k.line, `MCQ key: Q${k.number} has no question`);
}

// ---------------------------------------------------------------------------
// JSON
// ---------------------------------------------------------------------------

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

/**
 * Accepts:
 * - `{ "format": "batch/v1", "questions": [{ "question": …, "key": … }] }`,
 *   or just the array: the editor's `saveQuestion` shapes;
 * - a seed file (`content/seed/*.json`): `questions` + `answerKeys` matched by
 *   `displayNumber`. Seed-only fields (`order`, `points`, …) are dropped.
 */
export function parseBatchJson(text: string): BatchParse {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return {
      items: [],
      issues: [{ line: null, message: `not valid JSON: ${(e as Error).message}` }],
    };
  }
  const list = Array.isArray(data) ? data : isObject(data) ? data.questions : undefined;
  if (!Array.isArray(list))
    return {
      items: [],
      issues: [
        { line: null, message: `expected an array of questions or an object with "questions"` },
      ],
    };
  if (list.length === 0)
    return { items: [], issues: [{ line: null, message: "no questions found" }] };

  if (isObject(data) && Array.isArray(data.answerKeys)) return fromSeed(list, data.answerKeys);

  const issues: ParseIssue[] = [];
  const items: BatchItem[] = [];
  list.forEach((entry, i) => {
    const label = `item ${i + 1}`;
    if (!isObject(entry) || !isObject(entry.question) || !isObject(entry.key)) {
      issues.push({ line: null, message: `${label}: expected { "question": {…}, "key": {…} }` });
      return;
    }
    const extra = Object.keys(entry).filter((k) => k !== "question" && k !== "key");
    if (extra.length > 0)
      issues.push({ line: null, message: `${label}: unexpected field(s) ${extra.join(", ")}` });
    items.push({ label, line: null, question: entry.question, key: entry.key });
  });
  return { items, issues };
}

const SEED_QUESTION_FIELDS = {
  mcq: ["kind", "section", "domain", "stem", "options", "chooseCount"],
  pbq: ["kind", "section", "domain", "stem", "template", "payload"],
} as const;

function fromSeed(questions: unknown[], answerKeys: unknown[]): BatchParse {
  const issues: ParseIssue[] = [];
  const keys = new Map<string, Record<string, unknown>>();
  for (const k of answerKeys) {
    if (!isObject(k) || typeof k.displayNumber !== "string") {
      issues.push({ line: null, message: `answerKeys: every key needs a "displayNumber"` });
      continue;
    }
    if (keys.has(k.displayNumber))
      issues.push({ line: null, message: `answerKeys: "${k.displayNumber}" appears twice` });
    keys.set(k.displayNumber, k);
  }
  const items: BatchItem[] = [];
  questions.forEach((q, i) => {
    const number = isObject(q) && typeof q.displayNumber === "string" ? q.displayNumber : null;
    const label = number
      ? isObject(q) && q.kind === "pbq"
        ? `PBQ ${number}`
        : `Q${number}`
      : `item ${i + 1}`;
    if (!isObject(q) || (q.kind !== "mcq" && q.kind !== "pbq") || !number) {
      issues.push({
        line: null,
        message: `${label}: a seed question needs "kind" (mcq or pbq) and "displayNumber"`,
      });
      return;
    }
    const k = keys.get(number);
    keys.delete(number);
    if (!k) {
      issues.push({
        line: null,
        message: `${label}: no answer key with displayNumber "${number}"`,
      });
      return;
    }
    const question = Object.fromEntries(
      SEED_QUESTION_FIELDS[q.kind].filter((f) => q[f] !== undefined).map((f) => [f, q[f]]),
    );
    const { displayNumber: _n, ...key } = k;
    items.push({ label, line: null, question, key });
  });
  for (const n of keys.keys())
    issues.push({ line: null, message: `answerKeys: "${n}" has no question` });
  return { items, issues };
}
