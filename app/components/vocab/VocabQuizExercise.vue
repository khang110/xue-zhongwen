<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import type { VocabItem } from '../../../types/vocab'

const props = defineProps<{
  vocab: VocabItem[]
}>()

const useSimplifiedChars = useSimplified()
const autoSpeak = useAutoSpeakAnswer()
const autoNextOnCorrect = useAutoNextOnCorrect()
const { speak } = useSpeech()

function displayText(item: VocabItem) {
  return useSimplifiedChars.value ? item.simplified : item.traditional
}

const queue = ref<VocabItem[]>([])
const currentIndex = ref(0)
const correctCount = ref(0)
const wrongAnswers = ref<VocabItem[]>([])
const selectedId = ref<string | null>(null)
const checked = ref(false)
const options = ref<{ id: string, text: string, traditional: string, simplified: string }[]>([])

let autoNextTimer: ReturnType<typeof setTimeout> | null = null

const current = computed(() => queue.value[currentIndex.value] ?? null)
const total = computed(() => queue.value.length)
const isDone = computed(() => total.value > 0 && currentIndex.value >= total.value)
const isCorrect = computed(() => !!current.value && selectedId.value === current.value.id)

const { record } = useStreak()
watch(isDone, (done) => {
  if (done) record('lesson_quiz')
})

function clearAutoNext() {
  if (autoNextTimer) {
    clearTimeout(autoNextTimer)
    autoNextTimer = null
  }
}

function buildOptions(item: VocabItem) {
  const pool = props.vocab.filter((v) => v.id !== item.id)
  const distractors = shuffled(pool).slice(0, 3)
  options.value = shuffled([item, ...distractors]).map((v) => ({
    id: v.id,
    text: displayText(v),
    traditional: v.traditional,
    simplified: v.simplified
  }))
}

function loadQuestion() {
  selectedId.value = null
  checked.value = false
  const item = queue.value[currentIndex.value]
  if (item) buildOptions(item)
}

function startSession() {
  clearAutoNext()
  queue.value = shuffled(props.vocab)
  currentIndex.value = 0
  correctCount.value = 0
  wrongAnswers.value = []
  loadQuestion()
}

function retryWrongOnly() {
  if (!wrongAnswers.value.length) return
  clearAutoNext()
  queue.value = shuffled(wrongAnswers.value)
  currentIndex.value = 0
  correctCount.value = 0
  wrongAnswers.value = []
  loadQuestion()
}

function goNext() {
  clearAutoNext()
  currentIndex.value += 1
  loadQuestion()
}

/** Sau khi đã chọn đáp án, bấm vào từng lựa chọn để nghe đọc lựa chọn đó. */
function speakOption(optionId: string) {
  const opt = options.value.find((o) => o.id === optionId)
  if (opt) speak(opt.traditional, { simplifiedText: opt.simplified })
}

function selectOption(optionId: string) {
  if (!current.value) return
  if (checked.value) {
    speakOption(optionId)
    return
  }
  selectedId.value = optionId
  checked.value = true
  if (optionId === current.value.id) {
    correctCount.value += 1
    if (autoSpeak.value) {
      speak(current.value.traditional, { simplifiedText: current.value.simplified })
    }
    if (autoNextOnCorrect.value) {
      autoNextTimer = setTimeout(goNext, 700)
    }
  } else {
    wrongAnswers.value.push(current.value)
  }
}

function optionState(optionId: string) {
  if (!checked.value || !current.value) return 'idle'
  if (optionId === current.value.id) return 'correct'
  if (optionId === selectedId.value) return 'wrong'
  return 'idle'
}

onMounted(startSession)
watch(() => props.vocab, startSession)
onUnmounted(clearAutoNext)

useEventListener(window, 'keydown', (e: KeyboardEvent) => {
  if (!current.value || isDone.value) return
  const el = e.target as HTMLElement | null
  if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return

  if (!checked.value) {
    const n = Number(e.key)
    const picked = Number.isInteger(n) && n >= 1 ? options.value[n - 1] : undefined
    if (picked) {
      e.preventDefault()
      selectOption(picked.id)
    }
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    goNext()
  } else {
    const n = Number(e.key)
    const picked = Number.isInteger(n) && n >= 1 ? options.value[n - 1] : undefined
    if (picked) speakOption(picked.id)
  }
})
</script>

<template>
  <div>
    <div v-if="props.vocab.length < 2" class="rounded-[32px] border border-dashed border-ink-200 p-8 text-center text-ink-400">
      Cần ít nhất 2 từ vựng để tạo câu hỏi kiểm tra.
    </div>

    <div v-else-if="isDone" class="rounded-[32px] border border-jade-200 bg-jade-100 p-10 text-center">
      <p class="font-hanzi text-2xl text-jade-800">做完了！</p>
      <p class="mt-1 text-jade-700">Đúng {{ correctCount }} / {{ total }} câu.</p>

      <div v-if="wrongAnswers.length" class="mx-auto mt-6 max-w-lg text-left">
        <h3 class="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-400">
          Các câu sai ({{ wrongAnswers.length }})
        </h3>
        <ul class="space-y-2">
          <li
            v-for="(w, i) in wrongAnswers"
            :key="i"
            class="rounded-[22px] border border-seal-100 bg-white px-4 py-2.5 text-left text-sm"
          >
            <p class="text-ink-500">{{ w.meaningVi }}</p>
            <p class="mt-0.5 text-ink-600">
              Đáp án: <span class="font-hanzi text-base text-ink-900">{{ w.traditional }} / {{ w.simplified }}</span>
              <span class="ml-1 font-pinyin text-xs text-seal-700">{{ w.pinyin }}</span>
            </p>
          </li>
        </ul>
      </div>

      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <button
          v-if="wrongAnswers.length"
          type="button"
          class="rounded-full bg-seal-600 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-seal-700"
          @click="retryWrongOnly"
        >
          Làm lại câu sai
        </button>
        <button
          type="button"
          class="rounded-full bg-seal-600 px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-seal-700"
          @click="startSession"
        >
          Bắt đầu bài kiểm tra mới
        </button>
      </div>
    </div>

    <div v-else-if="current" class="mx-auto max-w-lg">
      <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p class="kicker">Câu {{ currentIndex + 1 }} / {{ total }}</p>
        <div class="flex gap-2">
          <button
            type="button"
            :title="autoNextOnCorrect ? 'Đang tự động chuyển câu khi đúng - bấm để tắt' : 'Đang tắt tự động chuyển câu - bấm để bật'"
            class="rounded-full border border-paper-line px-3 py-1 text-xs font-semibold text-ink-600 transition hover:bg-black/5 hover:text-seal-600"
            @click="autoNextOnCorrect = !autoNextOnCorrect"
          >
            {{ autoNextOnCorrect ? 'Tự động next: Bật' : 'Tự động next: Tắt' }}
          </button>
          <button
            type="button"
            :title="autoSpeak ? 'Đang tự động đọc đáp án đúng - bấm để tắt' : 'Đang tắt tự động đọc - bấm để bật'"
            class="rounded-full border border-paper-line px-3 py-1 text-xs font-semibold text-ink-600 transition hover:bg-black/5 hover:text-seal-600"
            @click="autoSpeak = !autoSpeak"
          >
            {{ autoSpeak ? 'Tự đọc đáp án: Bật' : 'Tự đọc đáp án: Tắt' }}
          </button>
        </div>
      </div>

      <div class="rounded-[32px] border border-paper-line bg-white p-7 text-center">
        <p class="text-xs font-bold uppercase tracking-[0.08em] text-ink-400">Nghĩa tiếng Việt</p>
        <p class="mt-1 font-heading text-[26px] font-bold leading-tight text-ink-800">{{ current.meaningVi }}</p>
        <p v-if="current.meaningEn" class="mt-1 text-xs text-ink-400">{{ current.meaningEn }}</p>
      </div>

      <div class="mt-4 grid grid-cols-2 gap-3">
        <button
          v-for="(option, i) in options"
          :key="option.id"
          type="button"
          :title="checked ? 'Bấm để nghe đọc' : undefined"
          class="flex items-center justify-center gap-2 rounded-2xl border-[1.5px] px-4 py-3 text-center font-hanzi text-2xl transition"
          :class="{
            'border-ink-200 hover:border-seal-300': optionState(option.id) === 'idle',
            'border-jade-400 bg-jade-50 text-jade-800': optionState(option.id) === 'correct',
            'border-seal-400 bg-seal-50 text-seal-700': optionState(option.id) === 'wrong'
          }"
          @click="selectOption(option.id)"
        >
          <span
            class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-ink-200 font-pinyin text-xs text-seal-700"
          >{{ i + 1 }}</span>
          <span>{{ option.text }}</span>
        </button>
      </div>

      <p class="mt-1.5 text-center text-xs text-ink-400">Phím 1–{{ options.length }}: chọn đáp án · Enter: câu tiếp theo<template v-if="checked"> · Bấm vào từng đáp án để nghe đọc</template></p>

      <div v-if="checked" class="mt-4 text-center">
        <p :class="isCorrect ? 'text-jade-700' : 'text-seal-600'" class="text-sm font-medium">
          {{ isCorrect ? 'Chính xác!' : 'Chưa đúng.' }}
        </p>
        <p class="mt-1 flex items-center justify-center gap-1.5 text-sm text-ink-600">
          Đáp án: <span class="font-hanzi text-base text-ink-900">{{ displayText(current) }}</span>
          <span class="font-pinyin text-xs text-seal-700">{{ current.pinyin }}</span>
          <SpeakerButton size="sm" :text="current.traditional" :simplified-text="current.simplified" />
        </p>
        <div class="mt-2 flex items-center justify-center gap-3">
          <button
            v-if="!isCorrect || !autoNextOnCorrect"
            type="button"
            class="rounded-full border border-paper-line px-4 py-2 text-sm font-semibold text-ink-800 transition hover:bg-black/5"
            @click="goNext"
          >
            Câu tiếp theo →
          </button>
          <span v-else class="text-xs text-ink-400">Đang tự động chuyển câu tiếp theo…</span>
        </div>
      </div>
    </div>
  </div>
</template>
