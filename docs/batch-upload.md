# Batch upload of questions

You can add many questions and their answers to a **draft** in one go. Open the draft in the question editor (`/tutor/versions/<id>`), choose **Import questions**, pick a file, then:

1. **Check file.** This is a dry run. It shows what would be imported, or lists every problem in the file.
2. **Import** adds the questions.

Tutors can import into their own drafts. The admin can import into the default exam's drafts. Published versions are never changed: create a draft from one first.

- **Keep them** (append) adds the file's questions to the end of each section.
- **Replace them** removes every question already in the draft, with its answer key, and puts the file's questions in their place.

The whole file goes in as one transaction. If any question has a problem, nothing is saved. Publishing is still a separate step: **Publish** runs the full rule set (explanations, set balance, domain spread).

**Limits:** 2 MB per file, and at most 500 questions in a version.

**Question types:** multiple choice with one answer, multiple choice with "Choose TWO", and the five PBQ templates (`sshLog`, `nmap`, `hashCheck`, `permissions`, `firewall`).

Worked examples are in [`content/batch-examples/`](../content/batch-examples/):

| File | What it shows |
|---|---|
| `mixed.md` | Markdown with all five PBQ templates (with explicit tags) and MCQs |
| `mcq.json` | JSON: single-answer, choose-two and two-option (true/false) MCQs |
| `pbq-all-templates.json` | JSON: one PBQ of each template |

These files can also be uploaded as they are:

- the full mock exam, `content/source/secplus-701-mock-exam.md`, which gives 95 questions;
- a seed file such as `content/seed/sy0-701.json`.

---

## Markdown

This is the mock-exam layout, with every part optional. Only these headings are read:

| Heading | Holds |
|---|---|
| `# Part 1: …` | PBQ set A: `## PBQ n. Title (k points)` |
| `# Part 2: …` | Multiple-choice questions: `**n.** stem`, then `- A. option` lines |
| `# Part 4: …` | PBQ set B (retake): `## PBQ Bn. Title (k points)` |
| `# Part 6: …` | Answers, in these `##` sections: |
| `## Part 1 PBQ solutions` | needed if Part 1 is present |
| `## Part 2 multiple-choice key` | needed if Part 2 is present |
| `## Part 4 retake solutions` | needed if Part 4 is present |
| `## Scoring` → `### Domain breakdown` | optional: a source of PBQ domains |

The first `#` heading can be a title. Parts 3 and 5, the exam header, pacing and oral questions are ignored.

### Multiple choice

```markdown
**12.** **(Choose TWO)** Which of the following …?

- A. …
- B. …
- C. …
```

- Each question has 2–6 options, lettered A, B, C… in order.
- `**(Choose TWO)**` must be bold and come first in the stem.
- Question numbers only pair each question with its key row. The editor numbers questions itself.

The key is a table in Part 6:

```markdown
| Q | Answer | Domain | Why |
|---|---|---|---|
| 12 | **A, C** | 3.0 | The explanation students see after marking. |
```

### PBQs

Each PBQ has these pieces, in this order:

1. The heading `## PBQ n. Title (k points)`, where `k` is the number of scored parts (for the firewall template, the number of rules).
2. `**Template:** sshLog | nmap | hashCheck | permissions | firewall`.
   - If you leave this line out, the template follows the PBQ number, as in the mock exam: 1 sshLog, 2 nmap, 3 hashCheck, 4 permissions, 5 firewall.
   - Always give it in new files.
3. `**Domain:** 1.0`–`5.0`.
   - If you leave this line out, the domain comes from the `### Domain breakdown` table (`PBQ n (k pts)`).
   - A set B PBQ uses its set A twin's domain.
4. Introduction text.
5. Exactly **one** ```` ```text ```` block, the exhibit (see the table below).
6. Parts: `**1a.** prompt`, `**1b.** …`.
   - `(Practice, not scored)` at the start of a prompt makes that part a practice part.
   - `- A. …` lines under a part make it a multiple-choice part (hashCheck only).

| Template | Text block | Parts | Answer bullet (Part 6) |
|---|---|---|---|
| `sshLog` | the log | text parts, each with a kind | `- …: **value**` |
| `permissions` | `ls -l` output, then a `$ cat …sshd_config` line and the config | text parts, each with a kind | `- …: **value**` |
| `nmap` | the scan output | port parts | `- …: **22**`, or `**23** … **22**` for a two-port part |
| `hashCheck` | `cat vendor_hashes.txt` output, one blank line, then `sha256sum` output | a part with options is multiple choice; a part without options is a pick from the file names | `- …: **file.deb**` or `- …: **B. full option text**` |
| `firewall` | the diagram | no parts. Instead: numbered requirements, a `Port choices: …. Action choices: ALLOW, DENY.` line, and a 6-column table with `______` in the Port and Action cells | `- Rule n (…): **443 / ALLOW**` |

**Kinds for text parts.** Tag a part with its answer kind straight after the label, for example `**1a.** *(ip)* Source IP address?`. `_(ip)_` works too; that is how Prettier rewrites it. The kinds are:

| Kind | Expects |
|---|---|
| `ip` | an IPv4 address |
| `integer` | a whole number |
| `octal` | a permission mode, such as `640` |
| `directive` | a config directive name |
| `path` | an absolute path |
| `text` | any text |

Untagged parts take the mock exam's kinds by position:
- sshLog: ip, text, integer
- permissions: path, octal, octal, directive

To use a different number of scored parts, tag every scored part.

**Solutions** go in Part 6, one block per PBQ:

```markdown
**PBQ 1. Title**

- First scored part: **answer**
- Second scored part: **answer**
- Practice 1c: `model answer for the practice part`

Explanation paragraph(s) shown after marking.
```

- Answer bullets match the scored parts in order.
- Practice parts need a `Practice <id>:` bullet.

---

## JSON

```json
{
  "format": "batch/v1",
  "questions": [
    { "question": { … }, "key": { … } }
  ]
}
```

A bare array of `{ "question", "key" }` objects also works. Each item has the same shape the editor saves (`editor.saveQuestion`).

**Multiple choice:**

```json
{
  "question": {
    "kind": "mcq",
    "section": "mcq",
    "domain": "3.0",
    "stem": "Which TWO …?",
    "options": [{ "id": "A", "text": "…" }, { "id": "B", "text": "…" }, { "id": "C", "text": "…" }],
    "chooseCount": 2
  },
  "key": { "correct": ["A", "C"], "explanation": "…" }
}
```

- `options`: 2–6 options with ids `A`–`F`.
- `chooseCount`: 1 or 2.
- `correct`: as many ids as `chooseCount`.

**PBQ:**

```json
{
  "question": {
    "kind": "pbq",
    "section": "pbqA",
    "domain": "4.0",
    "stem": "Investigate an SSH brute-force alert",
    "template": "sshLog",
    "payload": { "template": "sshLog", "intro": "…", "log": "…", "parts": [ … ] }
  },
  "key": { "parts": { "parts": { "1a": "…" }, "practice": { "1d": "…" } }, "explanation": "…" }
}
```

- `section`: `pbqA` (standard sitting) or `pbqB` (retake set).
- `payload`: one of the shapes below, by template. It must match `template`.
- `key.parts` is a `PbqKey`:
  - most templates: `{ "parts": { "<partId>": "value" | ["v1","v2"] }, "practice"?: { "<partId>": "model answer" } }`;
  - firewall: `{ "rules": [{ "port": "443", "action": "ALLOW" }, …] }`.

| Template | `payload` fields | Part shapes |
|---|---|---|
| `sshLog` | `intro`, `log`, `parts` | `{ id, prompt, kind: ip\|text\|integer\|octal\|directive\|path, scored }` |
| `permissions` | `intro`, `listings`, `sshdConfig`, `parts` | same as sshLog |
| `nmap` | `intro`, `scan`, `parts` | `{ id, prompt, kind: "port" \| "portPair" }`; a portPair key is `["23","22"]` |
| `hashCheck` | `intro`, `vendorHashes`, `computed`, `parts` | `{ id, prompt, kind: "pick", choices: [file names] }` or `{ id, prompt, kind: "mcq", options: [{id,text}] }` |
| `firewall` | `intro`, `requirements[]`, `diagram`, `rules[{source,destination,protocol: TCP\|UDP}]`, `portChoices[]`, `actionChoices[]` | none |

Every scored part needs a key. sshLog and permissions need at least one scored part. Points are worked out for you: one per scored part, or one per firewall rule.

**Seed files.** A file shaped like `content/seed/*.json`, with `questions` plus `answerKeys` matched by `displayNumber`, also works. Fields that only seeding uses (`exam`, `scoring`, `order`, `points` and so on) are ignored.

---

## Generating new questions

The quickest route is to copy `content/batch-examples/mixed.md`, or one of the JSON files, and fill it in. When an AI writes the questions, give it this file and one example, and ask for the same layout. Then use **Check file** to catch mistakes before anything is saved. Problems are reported with the line number (Markdown) or item number (JSON) and the field.
