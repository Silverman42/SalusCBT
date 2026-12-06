<script setup lang="ts">
// "Import questions" dialog: upload a Markdown or JSON file of questions and
// answer keys into a draft (editor.importBatch). Check runs the import as a
// dry run and shows what would be added, or every problem in the file; Import
// writes it. The file is parsed and checked on the server only.
import { computed, ref, useId, watch } from "vue";
import { api } from "~~/convex/_generated/api";
import type { Id } from "~~/convex/_generated/dataModel";
import { useEditorAction } from "~/composables/useEditorAction";
import {
  countsLine,
  formatOfFile,
  IMPORT_FILE_MAX,
  importedMessage,
  sniffFormat,
  TEMPLATE_NAME,
  type ImportFormat,
  type ImportMode,
  type ImportSummary,
} from "~/lib/batchImport";
import { editorErrorMessage, validationIssuesOf } from "~/lib/editor";

const open = defineModel<boolean>("open", { required: true });
const props = defineProps<{ versionId: Id<"examVersions">; questionCount: number }>();
const emit = defineEmits<{ imported: [summary: ImportSummary] }>();

const { $convex } = useNuxtApp();
const checkAction = useEditorAction();
const importAction = useEditorAction();
const busy = computed(() => checkAction.busy.value || importAction.busy.value);

const fileId = useId();
const formatId = useId();
const fileName = ref("");
const text = ref("");
const format = ref<ImportFormat>("markdown");
const mode = ref<ImportMode>("append");
const preview = ref<ImportSummary | null>(null);
const issues = ref<string[]>([]);
const error = ref("");
const fileInput = ref<HTMLInputElement | null>(null);

watch(open, (isOpen) => {
  if (!isOpen) return;
  fileName.value = "";
  text.value = "";
  format.value = "markdown";
  mode.value = "append";
  reset();
  if (fileInput.value) fileInput.value.value = "";
});

/** Anything that changes what would be imported clears the last check. */
function reset() {
  preview.value = null;
  issues.value = [];
  error.value = "";
}
watch([format, mode], reset);

async function pickFile(event: Event) {
  reset();
  const file = (event.target as HTMLInputElement).files?.[0];
  fileName.value = file?.name ?? "";
  text.value = "";
  if (!file) return;
  if (file.size > IMPORT_FILE_MAX) {
    error.value = `That file is ${(file.size / 1_000_000).toFixed(1)} MB; the limit is ${IMPORT_FILE_MAX / 1_000_000} MB. Split it into smaller files.`;
    return;
  }
  text.value = await file.text();
  format.value = formatOfFile(file.name) ?? sniffFormat(text.value);
}

const args = (dryRun: boolean) => ({
  versionId: props.versionId,
  format: format.value,
  text: text.value,
  mode: mode.value,
  dryRun,
});

const onError = (err: unknown) => {
  issues.value = validationIssuesOf(err) ?? [];
  error.value = editorErrorMessage(err, "import");
  return false;
};

async function check() {
  reset();
  const result = await checkAction.run(
    "import",
    () => $convex.mutation(api.editor.importBatch, args(true)),
    { onError },
  );
  if (result) preview.value = result;
}

async function runImport() {
  const result = await importAction.run(
    "import",
    () => $convex.mutation(api.editor.importBatch, args(false)),
    { success: (r) => importedMessage(r, mode.value), onError },
  );
  if (!result) return;
  open.value = false;
  emit("imported", result);
}

const MAX_SHOWN = 50;
</script>

<template>
  <UModal
    v-model:open="open"
    title="Import questions"
    description="Upload a Markdown or JSON file of questions and their answers. Every question is checked before anything is saved."
    :dismissible="!busy"
    :ui="{ content: 'sm:max-w-2xl' }"
  >
    <template #body>
      <form id="batch-import-form" class="flex flex-col gap-4 text-sm" @submit.prevent="check">
        <div class="flex flex-col gap-1.5">
          <label :for="fileId" class="text-[13px] font-bold text-muted-fg">File</label>
          <input
            :id="fileId"
            ref="fileInput"
            type="file"
            accept=".md,.markdown,.txt,.json,text/markdown,application/json,text/plain"
            class="rounded-[12px] bg-surface-2 px-3 py-2.5 text-sm file:mr-3 file:rounded-full file:border-0 file:bg-brand file:px-3 file:py-1 file:font-semibold file:text-white"
            @change="pickFile"
          />
          <p class="m-0 text-[13px] text-muted-fg">
            Markdown in the mock-exam layout, or JSON. Up to 2 MB and 500 questions. See
            <code>docs/batch-upload.md</code> for the formats.
          </p>
        </div>

        <div class="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label :for="formatId" class="text-[13px] font-bold text-muted-fg">Format</label>
          <select
            :id="formatId"
            v-model="format"
            class="h-10 rounded-[12px] bg-surface-2 px-3 text-sm font-semibold text-fg"
          >
            <option value="markdown">Markdown</option>
            <option value="json">JSON</option>
          </select>
        </div>

        <fieldset class="m-0 flex flex-col gap-2 border-0 p-0">
          <legend class="mb-2 p-0 text-[13px] font-bold text-muted-fg">
            Questions in this draft
          </legend>
          <label
            v-for="m in ['append', 'replace'] as const"
            :key="m"
            class="flex items-center gap-3 rounded-[16px] bg-surface-2 px-4 py-3"
          >
            <input
              v-model="mode"
              type="radio"
              name="import-mode"
              :value="m"
              class="size-5 flex-none accent-brand"
            />
            <span class="flex flex-col">
              <span class="font-bold">{{
                m === "append"
                  ? "Keep them, add the file's questions"
                  : "Replace them with the file's questions"
              }}</span>
              <span class="text-[13px] text-muted-fg">
                {{
                  m === "append"
                    ? "New questions go at the end of each section."
                    : `Removes the ${questionCount} question${questionCount === 1 ? "" : "s"} in this draft and their answers.`
                }}
              </span>
            </span>
          </label>
        </fieldset>

        <p
          v-if="error"
          role="alert"
          class="m-0 flex gap-2 rounded-[16px] bg-bad-soft px-4 py-3 font-semibold text-bad"
        >
          <UIcon name="i-lucide-circle-alert" class="mt-0.5 size-[18px] flex-none" />
          <span>{{ error }}</span>
        </p>
        <div
          v-if="issues.length > 0"
          class="flex max-h-64 flex-col gap-1 overflow-y-auto rounded-[16px] bg-surface-2 px-4 py-3"
        >
          <span class="font-bold">
            {{ issues.length === 1 ? "1 problem" : `${issues.length} problems` }} found:
          </span>
          <ul class="m-0 list-disc pl-5 font-mono text-[12.5px] leading-[1.5]">
            <li v-for="(issue, i) in issues.slice(0, MAX_SHOWN)" :key="i">{{ issue }}</li>
          </ul>
          <span v-if="issues.length > MAX_SHOWN" class="text-muted-fg">
            …and {{ issues.length - MAX_SHOWN }} more.
          </span>
        </div>

        <div
          v-if="preview"
          role="status"
          class="flex flex-col gap-1.5 rounded-[16px] bg-ok-soft px-4 py-3 text-fg"
        >
          <span class="flex items-center gap-2 font-bold text-ok">
            <UIcon name="i-lucide-circle-check" class="size-[18px] flex-none" />
            Ready to import {{ preview.added }} question{{ preview.added === 1 ? "" : "s" }}
          </span>
          <span>{{ countsLine(preview.counts) }} · {{ preview.points }} points</span>
          <span v-if="preview.templates.length > 0" class="text-[13px]">
            PBQ templates:
            {{
              preview.templates
                .map((t) => `${TEMPLATE_NAME[t.template] ?? t.template} ×${t.count}`)
                .join(", ")
            }}
          </span>
          <span class="text-[13px]">
            Points by domain:
            {{ preview.byDomain.map((d) => `${d.domain} ${d.points}`).join(" · ") }}
          </span>
          <span
            v-if="mode === 'replace' && preview.removed > 0"
            class="text-[13px] font-semibold text-warn"
          >
            {{ preview.removed }} question{{ preview.removed === 1 ? "" : "s" }} already in this
            draft will be removed.
          </span>
        </div>
      </form>
    </template>
    <template #footer>
      <div class="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <UButton
          color="neutral"
          variant="soft"
          label="Cancel"
          :disabled="busy"
          @click="open = false"
        />
        <UButton
          v-if="!preview"
          type="submit"
          form="batch-import-form"
          icon="i-lucide-list-checks"
          label="Check file"
          :disabled="!text || busy"
          :loading="checkAction.busy.value"
        />
        <UButton
          v-else
          icon="i-lucide-file-up"
          :color="mode === 'replace' ? 'error' : 'primary'"
          :label="
            mode === 'replace'
              ? `Replace with ${preview.added} questions`
              : `Import ${preview.added} questions`
          "
          :loading="importAction.busy.value"
          @click="runImport"
        />
      </div>
    </template>
  </UModal>
</template>
