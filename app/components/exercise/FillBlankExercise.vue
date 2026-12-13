<script setup lang="ts">
import type { FillBlankExercise } from '../../../types/exercise'

const props = defineProps<{
  exercise: FillBlankExercise
}>()

const { isCorrectAnswer } = useExerciseChecker()

const showPinyin = usePinyinVisible()

const segments = computed(() => props.exercise.textWithBlanks.split(/_{3,}/))
const fullTextPinyin = computed(() => toPinyinText(props.exercise.textWithBlanks))
const promptPinyin = computed(() => (props.exercise.prompt ? toPinyinText(props.exercise.prompt) : ''))
const wordBankPinyin = computed(() => (props.exercise.wordBank ?? []).map((w) => toPinyinText(w)))
const blanks = computed(() => [...props.exercise.blanks].sort((a, b) => a.index - b.index))

/** Ô nhập rộng theo độ dài đáp án (câu trả lời mở dài hơn từ đơn); tối đa 100% dòng. */
function blankWidth(i: number): string {
  const longest = Math.max(0, ...(blanks.value[i]?.acceptedAnswers ?? []).map((a) => [...a].length))
  return `${Math.min(28, Math.max(6, longest * 1.05 + 2))}em`
}

const answers = ref<string[]>(blanks.value.map(() => ''))
const checked = ref(false)

const { canSave, saving, savedAtLabel, justSaved, save, clearSaved } = useSavableExercise(
  props.exercise.id,
  () => ({ kind: 'fill-blank' as const, answers: [...answers.value], checked: checked.value })
)

function handleCheck() {
  checked.value = true
}

function handleReset() {
  answers.value = blanks.value.map(() => '')
  checked.value = false
  clearSaved()
}

function isBlankCorrect(i: number): boolean {
  return isCorrectAnswer(answers.value[i] ?? '', blanks.value[i]?.acceptedAnswers ?? [])
}
</script>

<template>
  <div class="rounded-[28px] border border-paper-line bg-white p-5">
    <p v-if="exercise.prompt" class="whitespace-pre-line font-hanzi text-sm leading-relaxed text-ink-600">{{ exercise.prompt }}</p>
    <p v-if="exercise.prompt && showPinyin" class="mb-2 whitespace-pre-line font-pinyin text-xs text-seal-700">{{ promptPinyin }}</p>

    <div v-if="exercise.wordBank?.length" class="mb-3 flex flex-wrap gap-1.5 rounded-[20px] bg-paper px-4 py-2.5">
      <span
        v-for="(w, i) in exercise.wordBank"
        :key="w"
        class="rounded border border-ink-200 bg-white px-2 py-0.5 text-sm text-ink-700"
      >
        <span class="font-hanzi">{{ w }}</span>
        <span v-if="showPinyin" class="ml-1 font-pinyin text-xs text-seal-700">{{ wordBankPinyin[i] }}</span>
      </span>
    </div>

    <p class="font-hanzi text-base leading-loose text-ink-900">
      <template v-for="(seg, i) in segments" :key="i">
        <span class="whitespace-pre-line">{{ seg }}</span>
        <template v-if="i < blanks.length">
          <input
            v-model="answers[i]"
            :disabled="checked"
            :style="{ width: blankWidth(i) }"
            class="mx-1 inline-block max-w-full rounded border-b-2 border-ink-300 bg-paper px-1 py-0.5 text-center font-hanzi text-base outline-none focus:border-seal-500"
            :class="checked ? (isBlankCorrect(i) ? 'border-jade-500 bg-jade-50' : 'border-seal-500 bg-seal-50') : ''"
          >
        </template>
      </template>
    </p>
    <p v-if="showPinyin" class="mt-1 whitespace-pre-line font-pinyin text-xs text-seal-700">{{ fullTextPinyin }}</p>

    <div v-if="checked" class="mt-2 space-y-1 text-sm text-ink-600">
      <p v-for="(b, i) in blanks" :key="i">
        <span class="text-ink-400">Chỗ trống {{ i + 1 }} - đáp án tham khảo: </span>
        <span class="font-hanzi text-ink-800">{{ b.acceptedAnswers.join(' / ') }}</span>
      </p>
    </div>

    <div class="mt-3 flex items-center gap-3">
      <button
        v-if="!checked"
        type="button"
        class="rounded-full bg-seal-600 px-5 py-2 text-sm font-semibold text-paper transition hover:bg-seal-700"
        @click="handleCheck"
      >
        Kiểm tra
      </button>
      <button
        v-else
        type="button"
        class="rounded-full border border-paper-line px-4 py-2 text-sm font-semibold text-ink-800 transition hover:bg-black/5"
        @click="handleReset"
      >
        Làm lại
      </button>
      <ExerciseSaveButton
        :can-save="canSave"
        :saving="saving"
        :just-saved="justSaved"
        :saved-at-label="savedAtLabel"
        @save="save"
      />
    </div>
  </div>
</template>
