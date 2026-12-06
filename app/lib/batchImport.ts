// Batch import dialog helpers (editor.importBatch). Pure, so they are unit
// tested. The file itself is parsed and checked on the server only: answer
// keys and the parser stay out of the app bundle (SE-1).

export type ImportFormat = "json" | "markdown";
export type ImportMode = "append" | "replace";

/** Largest file the dialog sends (`BATCH_TEXT_MAX` on the server, in bytes ≈ characters). */
export const IMPORT_FILE_MAX = 2_000_000;

/** The format a file name suggests, or null when the extension is unknown. */
export function formatOfFile(name: string): ImportFormat | null {
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase();
  if (ext === "json") return "json";
  if (ext === "md" || ext === "markdown" || ext === "txt") return "markdown";
  return null;
}

/** Guess from the content when the extension doesn't say. */
export function sniffFormat(text: string): ImportFormat {
  const t = text.trimStart();
  return t.startsWith("{") || t.startsWith("[") ? "json" : "markdown";
}

export type ImportSummary = {
  dryRun: boolean;
  added: number;
  removed: number;
  counts: { pbqA: number; pbqB: number; mcq: number };
  points: number;
  byDomain: { domain: string; points: number }[];
  templates: { template: string; count: number }[];
  displayNumbers: string[];
};

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "85 multiple choice · 5 PBQs in set A · 5 PBQs in set B". */
export function countsLine(counts: ImportSummary["counts"]): string {
  const parts: string[] = [];
  if (counts.mcq > 0) parts.push(`${counts.mcq} multiple choice`);
  if (counts.pbqA > 0) parts.push(`${plural(counts.pbqA, "PBQ")} in set A`);
  if (counts.pbqB > 0) parts.push(`${plural(counts.pbqB, "PBQ")} in set B`);
  return parts.join(" · ");
}

export const TEMPLATE_NAME: Record<string, string> = {
  sshLog: "SSH log",
  nmap: "nmap scan",
  hashCheck: "Hash check",
  permissions: "Permissions",
  firewall: "Firewall",
};

/** The toast after a successful import. */
export function importedMessage(summary: ImportSummary, mode: ImportMode): string {
  const added = plural(summary.added, "question");
  if (mode === "replace") return `Replaced ${plural(summary.removed, "question")} with ${added}.`;
  return `Added ${added} to this draft.`;
}
