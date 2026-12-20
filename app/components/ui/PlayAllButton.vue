<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    items: { text: string; simplifiedText?: string }[]
    label?: string
  }>(),
  { label: 'Đọc toàn bộ' }
)

const emit = defineEmits<{
  (e: 'index', i: number): void
  /** vị trí [start, end) của chữ/từ đang được đọc trong câu thứ i */
  (e: 'boundary', i: number, start: number, end: number): void
}>()

const { isSupported, speakQueue, stop, pause, resume } = useSpeech()

const RATES = [0.5, 0.65, 0.85, 1, 1.25, 1.5]
const status = ref<'idle' | 'playing' | 'paused'>('idle')
const current = ref(0)
const rate = ref(0.85)
let token = 0

function start(at: number) {
  const my = ++token
  resume() // thoát trạng thái pause của trình duyệt trước khi phát mới
  status.value = 'playing'
  current.value = at
  speakQueue(props.items, {
    rate: rate.value,
    startAt: at,
    onBoundary: (i, start, end) => {
      if (my === token) emit('boundary', i, start, end)
    },
    onIndex: (i) => {
      if (my !== token) return
      current.value = i
      emit('index', i)
    },
    onDone: () => {
      if (my !== token) return
      status.value = 'idle'
      current.value = 0
      emit('index', -1)
    }
  })
}

function togglePlay() {
  if (status.value === 'playing') {
    pause()
    status.value = 'paused'
  } else if (status.value === 'paused') {
    resume()
    status.value = 'playing'
  } else if (props.items.length) {
    start(current.value)
  }
}

function halt() {
  token++
  stop()
  status.value = 'idle'
  current.value = 0
  emit('index', -1)
}

function onSeek(e: Event) {
  const at = Number((e.target as HTMLInputElement).value)
  if (status.value === 'idle') {
    current.value = at
    return
  }
  start(at)
}

function onRate(e: Event) {
  rate.value = Number((e.target as HTMLSelectElement).value)
  if (status.value !== 'idle') start(current.value)
}

watch(() => props.items, () => {
  if (status.value !== 'idle') halt()
  else current.value = 0
})

onBeforeUnmount(() => {
  if (status.value !== 'idle') {
    token++
    stop()
  }
})
</script>

<template>
  <div
    v-if="isSupported && items.length"
    class="mx-auto flex w-full max-w-[1100px] flex-wrap items-center gap-3 rounded-full border border-paper-line bg-white px-4 py-2 text-sm text-ink-700"
  >
    <button
      type="button"
      class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-seal-600 text-white transition hover:bg-seal-700"
      :title="status === 'playing' ? 'Tạm dừng' : status === 'paused' ? 'Tiếp tục' : label"
      @click="togglePlay"
    >
      <svg v-if="status === 'playing'" viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4">
        <rect x="6" y="5" width="4" height="14" rx="1" />
        <rect x="14" y="5" width="4" height="14" rx="1" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4">
        <path d="M7 4v16l13-8z" />
      </svg>
    </button>
    <button
      v-if="status !== 'idle'"
      type="button"
      class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-500 transition hover:bg-seal-50 hover:text-seal-600"
      title="Dừng"
      @click="halt"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" class="h-4 w-4"><rect x="6" y="6" width="12" height="12" rx="1.5" /></svg>
    </button>
    <span v-if="status === 'idle'" class="font-medium">{{ label }}</span>
    <input
      type="range"
      min="0"
      :max="items.length - 1"
      step="1"
      :value="current"
      class="min-w-[120px] flex-1 accent-seal-600"
      aria-label="Tua"
      @change="onSeek"
    >
    <span class="w-12 shrink-0 text-center text-xs tabular-nums text-ink-500">{{ current + 1 }}/{{ items.length }}</span>
    <select
      :value="rate"
      class="shrink-0 rounded-full border border-paper-line bg-white px-2 py-1 text-xs"
      aria-label="Tốc độ đọc"
      @change="onRate"
    >
      <option v-for="r in RATES" :key="r" :value="r">{{ r }}x</option>
    </select>
  </div>
</template>
