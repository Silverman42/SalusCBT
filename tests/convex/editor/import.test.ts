// Batch import: editor.importBatch (docs/batch-upload.md).

import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { api, internal } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { errorCodeOf } from "../../../convex/lib/errors";
import type { SeedExam } from "../../../scripts/lib/types";
import seedJson from "../../../content/seed/sy0-701.json";
import mcqJson from "../../../content/batch-examples/mcq.json";
import mixedMd from "../../../content/batch-examples/mixed.md?raw";
import examMd from "../../../content/source/secplus-701-mock-exam.md?raw";
import { seedSignedIn, setup, type T } from "../lib/fixtures";

const seed = seedJson as SeedExam;
const mcqText = JSON.stringify(mcqJson);

async function rejection(p: Promise<unknown>): Promise<unknown> {
  const err = await p.then(
    () => null,
    (e: unknown) => e,
  );
  expect(err).not.toBeNull();
  return err;
}

async function issuesOf(p: Promise<unknown>): Promise<string[]> {
  const err = await rejection(p);
  expect(err).toBeInstanceOf(ConvexError);
  const data = (err as ConvexError<{ code: string; issues: string[] }>).data;
  expect(data.code).toBe("VALIDATION_FAILED");
  return data.issues;
}

async function rows(t: T, versionId: Id<"examVersions">) {
  return await t.run(async (ctx) => {
    const questions = await ctx.db
      .query("questions")
      .withIndex("by_version_section_order", (q) => q.eq("versionId", versionId))
      .collect();
    const keys = await ctx.db
      .query("answerKeys")
      .withIndex("by_version", (q) => q.eq("versionId", versionId))
      .collect();
    return { questions, keys };
  });
}

async function setupDraft() {
  const t = setup();
  const seeded = await t.mutation(internal.seed.importExam, { seed });
  const tutor = await seedSignedIn(t, { label: "tutor", role: "tutor" });
  const other = await seedSignedIn(t, { label: "other", role: "tutor" });
  const admin = await seedSignedIn(t, { label: "admin", role: "admin" });
  const { versionId } = await tutor.as.mutation(api.editor.createDraft, {
    fromVersionId: seeded.versionId,
    label: "Draft",
  });
  return { t, seeded, tutor, other, admin, versionId };
}

const base = { format: "json" as const, text: mcqText, mode: "append" as const, dryRun: false };

describe("editor.importBatch", () => {
  it("appends JSON questions to the end of the MCQ section with their keys", async () => {
    const { t, tutor, versionId } = await setupDraft();
    const result = await tutor.as.mutation(api.editor.importBatch, { ...base, versionId });
    expect(result).toMatchObject({
      dryRun: false,
      added: 3,
      removed: 0,
      counts: { pbqA: 0, pbqB: 0, mcq: 3 },
      points: 3,
      displayNumbers: ["91", "92", "93"],
    });
    const { questions, keys } = await rows(t, versionId);
    expect(questions).toHaveLength(98);
    const added = questions.filter((q) => ["91", "92", "93"].includes(q.displayNumber));
    expect(added.map((q) => q.chooseCount)).toEqual([1, 2, 1]);
    const key92 = keys.find((k) => k.questionId === added[1]!._id);
    expect(key92?.correct).toEqual(["A", "C"]);
  });

  it("a dry run summarises and writes nothing", async () => {
    const { t, tutor, versionId } = await setupDraft();
    const before = await rows(t, versionId);
    const result = await tutor.as.mutation(api.editor.importBatch, {
      versionId,
      format: "markdown",
      text: mixedMd,
      mode: "replace",
      dryRun: true,
    });
    expect(result).toMatchObject({
      dryRun: true,
      added: 8,
      removed: 95,
      counts: { pbqA: 5, pbqB: 0, mcq: 3 },
      points: 13,
      displayNumbers: [],
    });
    expect(result.templates.map((x) => x.template).sort()).toEqual([
      "firewall",
      "hashCheck",
      "nmap",
      "permissions",
      "sshLog",
    ]);
    expect(await rows(t, versionId)).toEqual(before);
  });

  it("replace removes the draft's questions and keys, then numbers the new ones", async () => {
    const { t, tutor, versionId } = await setupDraft();
    const result = await tutor.as.mutation(api.editor.importBatch, {
      versionId,
      format: "markdown",
      text: mixedMd,
      mode: "replace",
      dryRun: false,
    });
    expect(result.displayNumbers).toEqual(["1", "2", "3", "4", "5", "6", "7", "8"]);
    const { questions, keys } = await rows(t, versionId);
    expect(questions).toHaveLength(8);
    expect(keys).toHaveLength(8);
    const ssh = questions.find((q) => q.template === "sshLog")!;
    expect(ssh.points).toBe(2);
    expect(ssh.domain).toBe("4.0");
    const sshKey = keys.find((k) => k.questionId === ssh._id)!;
    expect(sshKey.parts).toEqual({
      parts: { "1a": "203.0.113.50", "1b": "dave" },
      practice: { "1c": "grep '203.0.113.50' auth.log | awk '{print $9}' | sort -u" },
    });
  });

  it("imports the whole mock exam into an empty draft, which then publishes", async () => {
    const { t, tutor, versionId } = await setupDraft();
    await tutor.as.mutation(api.editor.importBatch, {
      versionId,
      format: "markdown",
      text: examMd,
      mode: "replace",
      dryRun: false,
    });
    const { questions } = await rows(t, versionId);
    expect(questions).toHaveLength(95);
    const published = await tutor.as.mutation(api.editor.publish, { versionId });
    expect(published.totalPoints).toBe(102);
  });

  it("accepts a seed file", async () => {
    const { tutor, versionId } = await setupDraft();
    const result = await tutor.as.mutation(api.editor.importBatch, {
      ...base,
      versionId,
      text: JSON.stringify(seed),
      mode: "replace",
      dryRun: true,
    });
    expect(result.counts).toEqual({ pbqA: 5, pbqB: 5, mcq: 85 });
  });

  it("rejects the whole batch when one item is bad, listing every problem", async () => {
    const { t, tutor, versionId } = await setupDraft();
    const bad = structuredClone(mcqJson);
    bad.questions[1]!.key.correct = ["A", "Z"];
    bad.questions[2]!.question.stem = " ";
    const issues = await issuesOf(
      tutor.as.mutation(api.editor.importBatch, {
        ...base,
        versionId,
        text: JSON.stringify(bad),
      }),
    );
    expect(issues).toEqual([
      'item 2: key.correct[1]: "Z" is not an option',
      "item 3: question.stem: must not be blank",
    ]);
    expect((await rows(t, versionId)).questions).toHaveLength(95);
  });

  it("reports Markdown problems with line numbers", async () => {
    const { tutor, versionId } = await setupDraft();
    const broken = mixedMd.replace("**Template:** nmap", "**Template:** portscan");
    const issues = await issuesOf(
      tutor.as.mutation(api.editor.importBatch, {
        ...base,
        versionId,
        format: "markdown",
        text: broken,
      }),
    );
    const line = mixedMd.split("\n").findIndex((l) => l === "**Template:** nmap") + 1;
    expect(issues[0]).toBe(
      `line ${line}: PBQ 2: unknown template "portscan" (use sshLog, nmap, hashCheck, permissions, firewall)`,
    );
  });

  it("rejects bad JSON and shapes that don't match", async () => {
    const { tutor, versionId } = await setupDraft();
    expect(
      (
        await issuesOf(tutor.as.mutation(api.editor.importBatch, { ...base, versionId, text: "{" }))
      )[0],
    ).toMatch(/^not valid JSON/);
    const wrong = [{ question: { kind: "mcq", section: "mcq" }, key: { explanation: "" } }];
    const issues = await issuesOf(
      tutor.as.mutation(api.editor.importBatch, {
        ...base,
        versionId,
        text: JSON.stringify(wrong),
      }),
    );
    expect(issues.some((i) => i.startsWith("item 1: question"))).toBe(true);
  });

  it("keeps the version under the question cap", async () => {
    const { tutor, versionId } = await setupDraft();
    const many = {
      questions: Array.from({ length: 410 }, () => mcqJson.questions[0]),
    };
    const issues = await issuesOf(
      tutor.as.mutation(api.editor.importBatch, {
        ...base,
        versionId,
        text: JSON.stringify(many),
      }),
    );
    expect(issues).toEqual(["version: would hold 505 questions, at most 500"]);
  });

  it("only the draft's owner can import, and never into a published version", async () => {
    const { t, seeded, tutor, other, admin, versionId } = await setupDraft();
    expect(
      errorCodeOf(await rejection(t.mutation(api.editor.importBatch, { ...base, versionId }))),
    ).toBe("UNAUTHENTICATED");
    expect(
      errorCodeOf(
        await rejection(other.as.mutation(api.editor.importBatch, { ...base, versionId })),
      ),
    ).toBe("NOT_FOUND");
    // The admin can see a tutor's draft but not edit it.
    expect(
      await issuesOf(admin.as.mutation(api.editor.importBatch, { ...base, versionId })),
    ).toEqual(["version: only its owner can edit this draft"]);
    expect(
      await issuesOf(
        admin.as.mutation(api.editor.importBatch, { ...base, versionId: seeded.versionId }),
      ),
    ).toEqual(["version: a published version can't be changed; create a draft from it"]);
    // The tutor can import into their own draft.
    await tutor.as.mutation(api.editor.importBatch, { ...base, versionId });
  });
});
