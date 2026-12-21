<script setup lang="ts">
import { getLessonById, lessons as allLessons } from '../../../data/lessons'

const route = useRoute()
const router = useRouter()
const lessonId = computed(() => String(route.params.id))
const lesson = computed(() => getLessonById(lessonId.value))

// Thứ tự theo trình tự học: hội thoại → đoạn văn → từ vựng → ngữ pháp → luyện từ → bài tập
const allTabs = [
  { key: 'dialogue', label: 'Hội thoại' },
  { key: 'reading', label: 'Đoạn văn' },
  { key: 'vocab', label: 'Từ vựng' },
  { key: 'grammar', label: 'Ngữ pháp' },
  { key: 'drill', label: 'Luyện tập' },
  { key: 'practice', label: 'Bài tập' }
] as const

type TabKey = (typeof allTabs)[number]['key']
const tabKeys = allTabs.map((t) => t.key) as readonly string[]
// Tab nằm trên URL (?tab=grammar) để tải lại trang hoặc bấm Back vẫn giữ đúng chỗ.
// Liên kết từ trang khác (#vocab-…) mở thẳng tab Từ vựng.
function initialTab(): TabKey {
  const q = typeof route.query.tab === 'string' ? route.query.tab : ''
  if (tabKeys.includes(q)) return q as TabKey
  return route.hash.startsWith('#vocab-') ? 'vocab' : 'dialogue'
}
const isDaily = computed(() => lesson.value?.book === 'DL')
// Bài giao tiếp: "Ngữ pháp" thành "Mẫu câu"; ẩn tab Đoạn văn khi bài không có đoạn văn.
const tabs = computed(() =>
  allTabs
    .filter((t) => t.key !== 'reading' || !!lesson.value?.shortReading)
    .map((t) => (isDaily.value && t.key === 'grammar' ? { ...t, label: 'Mẫu câu' } : t))
)
const activeTab = ref<TabKey>(initialTab())
function selectTab(key: TabKey) {
  activeTab.value = key
  router.replace({ query: { ...route.query, tab: key }, hash: route.hash })
}
watch(lessonId, () => {
  activeTab.value = initialTab()
})
const drillMode = ref<'quiz' | 'writing'>('quiz')

function scrollToGrammar(id: string) {
  document.getElementById(`grammar-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const { getStats } = useSrsStorage()
const stats = ref<{ learned: number; total: number; dueToday: number } | null>(null)

async function loadProgress() {
  const l = lesson.value
  if (!l || l.status !== 'available') return
  try {
    stats.value = await getStats(l.vocab.map((v) => v.id))
  } catch {
    // Tiến độ chỉ là thông tin phụ - lỗi mạng không chặn việc học.
  }
}
onMounted(() => {
  loadProgress()
  if (route.hash.startsWith('#vocab-')) {
    nextTick(() => document.getElementById(route.hash.slice(1))?.scrollIntoView({ block: 'center' }))
  }
})
watch(lessonId, loadProgress)

const { zoom, zoomIn, zoomOut, zoomReset } = useContentZoom()
const useSimplifiedChars = useSimplified()
const showPinyin = usePinyinVisible()
const showMeaning = useMeaningVisible()

// Số lượng hiện cạnh tên tab để biết trước bên trong có bao nhiêu mục.
const tabCounts = computed<Partial<Record<TabKey, number>>>(() => ({
  vocab: lesson.value?.vocab.length,
  grammar: lesson.value?.grammar.length,
  practice: lesson.value?.workbookExercises.length
}))

// Bài trước / bài sau trong cùng quyển (chỉ các bài đã có).
const siblings = computed(() => {
  const cur = lesson.value
  if (!cur) return { prev: undefined, next: undefined }
  const list = allLessons.filter((l) => bookOf(l) === bookOf(cur) && l.status === 'available')
  const i = list.findIndex((l) => l.id === cur.id)
  return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 ? list[i + 1] : undefined }
})

const vocab1 = computed(() => lesson.value?.vocab.filter((v) => v.group === 'vocab1') ?? [])
const vocab2 = computed(() => lesson.value?.vocab.filter((v) => v.group === 'vocab2') ?? [])

// Mỗi phần (生詞一 / 生詞二) gồm từ vựng + cụm từ cố định cùng phần.
// Cụm từ chưa gán phần được gộp vào phần 1 để không bị mất.
const vocabParts = computed(() => {
  const phrases = lesson.value?.phrases ?? []
  const parts = [
    { key: 'vocab1', title: isDaily.value ? '詞彙' : '生詞一', titleVi: isDaily.value ? 'Từ vựng' : 'Từ vựng phần 1', vocab: vocab1.value, phrases: phrases.filter((p) => p.group !== 'vocab2') },
    { key: 'vocab2', title: '生詞二', titleVi: 'Từ vựng phần 2', vocab: vocab2.value, phrases: phrases.filter((p) => p.group === 'vocab2') }
  ]
  return parts.filter((p) => p.vocab.length || p.phrases.length)
})

// Kiểm tra / Viết: gộp từ vựng + cụm từ cố định của bài
const practiceItems = computed(() => [
  ...(lesson.value?.vocab ?? []),
  ...phrasesToVocabItems(lesson.value?.id ?? '', lesson.value?.phrases)
])

const dialogueSpoken = computed(() => {
  const out: { text: string; simplifiedText: string; key: string }[] = []
  ;(lesson.value?.dialogues ?? []).forEach((scene, si) =>
    scene.forEach((line, li) => {
      if (line.speaker) out.push({ text: line.traditional, simplifiedText: line.simplified, key: `${si}-${li}` })
    })
  )
  return out
})
const playingDialogueKey = ref<string | null>(null)
// Chữ/từ đang được đọc (nếu trình duyệt báo boundary), tính theo vị trí ký tự trong câu
const spokenRange = ref<[number, number] | null>(null)
function onDialogueIndex(i: number) {
  playingDialogueKey.value = dialogueSpoken.value[i]?.key ?? null
  spokenRange.value = null
}
// Nút loa của từng câu/đoạn: chỉ xoá highlight nếu chính câu/đoạn đó vẫn đang là câu được tô
function onLinePlay(key: string) {
  playingDialogueKey.value = key
  spokenRange.value = null
}
function onLineDone(key: string) {
  if (playingDialogueKey.value !== key) return
  playingDialogueKey.value = null
  spokenRange.value = null
}
function onParaPlay(i: number) {
  playingParaIndex.value = i
  spokenRange.value = null
}
function onParaDone(i: number) {
  if (playingParaIndex.value !== i) return
  playingParaIndex.value = -1
  spokenRange.value = null
}
function onSingleBoundary(start: number, end: number) {
  spokenRange.value = [start, end]
}
function onSpokenBoundary(_i: number, start: number, end: number) {
  spokenRange.value = [start, end]
}

const playingParaIndex = ref(-1)
function onReadingIndex(i: number) {
  playingParaIndex.value = i
  spokenRange.value = null
}

const readingSpoken = computed(() =>
  readingParagraphs.value.map((p) => ({ text: p.traditional, simplifiedText: p.simplified }))
)

const readingParagraphs = computed(() => {
  const reading = lesson.value?.shortReading
  if (!reading) return []
  const displayText = useSimplifiedChars.value ? reading.simplified : reading.traditional
  const displayParas = displayText.split('\n\n')
  const traditionalParas = reading.traditional.split('\n\n')
  const pinyinParas = reading.simplified.split('\n\n')
  return displayParas.map((text, i) => ({
    // Đoạn đầu ngắn, không có dấu chấm câu = tên bài đọc, hiện như tiêu đề.
    isTitle: i === 0 && displayParas.length > 1 && text.length <= 24 && !text.includes('。'),
    text,
    traditional: traditionalParas[i] ?? text,
    simplified: pinyinParas[i] ?? text,
    pinyin: toPinyinText(pinyinParas[i]?.trim() ?? '')
  }))
})
</script>

<template>
  <div v-if="!lesson">
    <p class="text-ink-500">Không tìm thấy bài học này.</p>
  </div>

  <div v-else-if="lesson.status === 'coming-soon'" class="rounded-xl border border-dashed border-ink-200 bg-white p-8 text-center">
    <p class="font-hanzi text-2xl text-ink-800">{{ lesson.titleTraditional }}</p>
    <p class="mt-1 text-ink-500">{{ lesson.titleVi }}</p>
    <p class="mt-4 text-sm text-ink-400">Bài này đang được soạn, bạn quay lại sau nhé. Trong lúc chờ, hãy học các bài đã có ở trang chủ.</p>
    <NuxtLink to="/" class="mt-4 inline-block rounded-full bg-seal-600 px-5 py-2.5 text-sm font-bold text-paper hover:bg-seal-700">Về danh sách bài học</NuxtLink>
  </div>

  <div v-else class="flex flex-col gap-4 pt-3">
    <header class="flex items-center gap-3">
      <NuxtLink
        to="/"
        class="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-paper-line bg-white text-seal-600 transition hover:bg-seal-50"
        title="Tất cả bài học"
        aria-label="Về danh sách bài học"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
      </NuxtLink>
      <div class="min-w-0 flex-1">
        <h1 class="flex flex-wrap items-baseline gap-x-3 leading-tight">
          <span class="font-hanzi text-[clamp(22px,3.2vw,30px)] font-bold text-ink-800">
            {{ useSimplifiedChars ? lesson.titleSimplified : lesson.titleTraditional }}
          </span>
          <span class="text-sm text-ink-500">{{ lessonLabel(lesson) }} · {{ lesson.titleVi }}</span>
        </h1>
      </div>
      <span v-if="stats" class="hidden shrink-0 rounded-full bg-jade-100 px-3.5 py-1.5 text-sm font-bold text-jade-900 sm:inline">
        {{ stats.learned }}/{{ stats.total }} từ đã thuộc
      </span>
    </header>

    <div class="sticky top-[61px] z-[9] -mx-4 flex flex-col gap-2 border-b border-paper-line/70 bg-paper/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 md:flex-row md:items-center md:justify-between">
      <nav class="-mx-1 flex gap-1 overflow-x-auto px-1 pb-0.5" role="tablist" aria-label="Nội dung bài học">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.key"
          class="flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="activeTab === tab.key ? 'bg-seal-600 text-paper' : 'bg-white text-ink-700 hover:text-seal-700'"
          @click="selectTab(tab.key)"
        >
          {{ tab.label }}
          <span
            v-if="tabCounts[tab.key]"
            class="rounded-full px-1.5 text-xs tabular-nums"
            :class="activeTab === tab.key ? 'bg-white/20' : 'bg-paper text-ink-500'"
          >{{ tabCounts[tab.key] }}</span>
        </button>
      </nav>

      <div class="flex shrink-0 items-center gap-3">
      <div class="flex items-center gap-1" role="group" aria-label="Phóng to thu nhỏ nội dung">
        <button
          type="button"
          class="grid h-8 w-8 place-items-center rounded-full bg-white text-base font-bold text-ink-700 hover:text-seal-700 disabled:opacity-40"
          title="Thu nhỏ"
          aria-label="Thu nhỏ"
          :disabled="zoom <= ZOOM_MIN"
          @click="zoomOut"
        >−</button>
        <button
          type="button"
          class="min-w-[3rem] rounded-full px-1.5 py-1 text-xs tabular-nums text-ink-500 hover:text-seal-700"
          title="Về 100%"
          @click="zoomReset"
        >{{ Math.round(zoom * 100) }}%</button>
        <button
          type="button"
          class="grid h-8 w-8 place-items-center rounded-full bg-white text-base font-bold text-ink-700 hover:text-seal-700 disabled:opacity-40"
          title="Phóng to"
          aria-label="Phóng to"
          :disabled="zoom >= ZOOM_MAX"
          @click="zoomIn"
        >+</button>
      </div>

      <div
        v-if="activeTab === 'dialogue' || activeTab === 'vocab' || activeTab === 'reading' || activeTab === 'grammar' || activeTab === 'practice'"
        class="flex shrink-0 items-center gap-2"
      >
        <span class="text-xs text-ink-400">Hiện:</span>
        <button
          v-if="activeTab === 'dialogue' || activeTab === 'reading' || activeTab === 'grammar' || activeTab === 'practice'"
          type="button"
          :title="showMeaning ? 'Đang hiện nghĩa tiếng Việt - bấm để ẩn' : 'Đang ẩn nghĩa tiếng Việt - bấm để hiện'"
          class="toggle-pill"
          :class="{ 'toggle-pill--on': showMeaning }"
          @click="showMeaning = !showMeaning"
        >
          <span class="toggle-pill__track" />Nghĩa
        </button>
        <button
          type="button"
          :title="showPinyin ? 'Đang hiện pinyin - bấm để ẩn' : 'Đang ẩn pinyin - bấm để hiện'"
          class="toggle-pill"
          :class="{ 'toggle-pill--on': showPinyin }"
          @click="showPinyin = !showPinyin"
        >
          <span class="toggle-pill__track" />Pinyin
        </button>
      </div>
      </div>
    </div>

    <div :style="zoom !== 1 ? { zoom } : undefined">
    <section v-if="activeTab === 'dialogue'" class="space-y-6">
      <PlayAllButton
        :items="dialogueSpoken"
        label="Đọc toàn bộ hội thoại"
        @index="onDialogueIndex"
        @boundary="onSpokenBoundary"
      />
      <div v-for="(scene, sceneIdx) in lesson.dialogues" :key="sceneIdx" class="space-y-3">
        <div
          v-for="(line, lineIdx) in scene"
          :key="lineIdx"
          class="mx-auto max-w-[1100px]"
          :class="[
            line.speaker ? 'rounded-[26px] bg-white px-5 py-3.5' : 'bg-transparent text-center italic text-ink-400',
            playingDialogueKey === `${sceneIdx}-${lineIdx}` ? 'ring-2 ring-seal-300' : ''
          ]"
        >
          <p v-if="line.speaker" class="mb-1 text-xs font-semibold text-seal-600">{{ line.speaker }}</p>
          <div class="flex flex-wrap items-baseline gap-2">
            <span class="font-hanzi leading-relaxed text-ink-900" :class="line.speaker ? 'text-base' : 'text-sm'">
              <HighlightText
                :text="useSimplifiedChars ? line.simplified : line.traditional"
                :range="playingDialogueKey === `${sceneIdx}-${lineIdx}` ? spokenRange : null"
              />
            </span>
            <SpeakerButton
              v-if="line.speaker"
              size="sm"
              :text="line.traditional"
              :simplified-text="line.simplified"
              @play="onLinePlay(`${sceneIdx}-${lineIdx}`)"
              @boundary="onSingleBoundary"
              @done="onLineDone(`${sceneIdx}-${lineIdx}`)"
            />
          </div>
          <p v-if="line.speaker && showPinyin" class="mt-1 font-pinyin text-xs text-seal-700">{{ line.pinyin }}</p>
          <p v-if="line.speaker && showMeaning" class="mt-1 text-sm text-ink-600">{{ line.vietnamese }}</p>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'vocab'" class="space-y-6">
      <div v-for="part in vocabParts" :key="part.key" class="space-y-4">
        <h2 class="font-hanzi text-2xl font-bold text-ink-800">{{ part.title }} <span class="font-sans text-base font-normal text-ink-500">{{ part.titleVi }}</span></h2>
        <div class="grid gap-3 sm:grid-cols-2">
          <VocabCard v-for="item in part.vocab" :key="item.id" :item="item" />
        </div>
        <div v-if="part.phrases.length">
          <h3 class="mb-2 text-sm font-semibold uppercase tracking-wide text-ink-400">Cụm từ cố định</h3>
          <ul class="grid gap-2 sm:grid-cols-2">
            <li
              v-for="(p, i) in part.phrases"
              :key="i"
              class="rounded-[22px] border border-paper-line bg-white px-4 py-2.5 text-sm"
            >
              <span class="font-hanzi text-ink-900">{{ useSimplifiedChars ? p.phraseSimplified : p.phraseTraditional }}</span>
              <SpeakerButton size="sm" :text="p.phraseTraditional" :simplified-text="p.phraseSimplified" class="ml-1 align-middle" />
              <span v-if="showPinyin" class="ml-2 font-pinyin text-xs text-seal-700">{{ p.pinyin }}</span>
              <br>
              <span class="text-ink-600">{{ p.meaningVi }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'drill'" class="space-y-4">
      <nav class="pill-tabs w-fit">
        <button type="button" class="pill-tab" :class="{ 'pill-tab--active': drillMode === 'quiz' }" @click="drillMode = 'quiz'">Kiểm tra</button>
        <button type="button" class="pill-tab" :class="{ 'pill-tab--active': drillMode === 'writing' }" @click="drillMode = 'writing'">Viết</button>
      </nav>
      <VocabQuizExercise v-if="drillMode === 'quiz'" :key="`quiz-${lesson.id}`" :vocab="practiceItems" />
      <VocabWritingExercise v-else :key="`writing-${lesson.id}`" :vocab="practiceItems" />
    </section>

    <section v-else-if="activeTab === 'grammar'">
      <p v-if="!lesson.grammar.length" class="text-ink-400">Bài này chưa có điểm ngữ pháp.</p>
      <div v-else class="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start lg:gap-6">
        <aside class="mb-4 lg:sticky lg:top-36 lg:mb-0">
          <p class="mb-2 text-xs font-medium uppercase tracking-wide text-ink-400">Điểm ngữ pháp</p>
          <ul class="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0">
            <li v-for="point in lesson.grammar" :key="point.id" class="shrink-0">
              <a
                :href="`#grammar-${point.id}`"
                class="flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-ink-600 hover:bg-seal-100 hover:text-seal-800"
                @click.prevent="scrollToGrammar(point.id)"
              >
                <span class="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-seal-100 text-xs text-seal-800">{{ point.order }}</span>
                <span class="truncate font-hanzi">{{ point.pattern }}</span>
              </a>
            </li>
          </ul>
        </aside>
        <div class="space-y-4">
          <GrammarPointCard v-for="point in lesson.grammar" :key="point.id" :point="point" />
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'reading'">
      <div v-if="lesson.shortReading" class="rounded-[32px] border border-paper-line bg-white p-7">
        <PlayAllButton
          :items="readingSpoken"
          label="Đọc toàn bộ đoạn văn"
          class="mb-4"
          @index="onReadingIndex"
          @boundary="onSpokenBoundary"
        />
        <div class="space-y-3">
          <div
            v-for="(para, i) in readingParagraphs"
            :key="i"
            class="rounded-2xl transition-colors"
            :class="playingParaIndex === i ? 'bg-seal-50 ring-2 ring-seal-100' : ''"
          >
            <div class="flex items-start gap-2">
              <p
                class="whitespace-pre-line font-hanzi text-ink-900"
                :class="para.isTitle ? 'text-xl font-bold' : 'text-base leading-loose'"
              ><HighlightText :text="para.text" :range="playingParaIndex === i ? spokenRange : null" /></p>
              <SpeakerButton
                size="sm"
                pausable
                :text="para.traditional"
                :simplified-text="para.simplified"
                class="mt-2 shrink-0"
                @play="onParaPlay(i)"
                @boundary="onSingleBoundary"
                @done="onParaDone(i)"
              />
            </div>
            <p v-if="showPinyin" class="mt-1 whitespace-pre-line font-mono-pinyin text-xs leading-relaxed text-ink-400">{{ para.pinyin }}</p>
          </div>
        </div>
        <template v-if="showMeaning">
          <hr class="my-4 border-ink-100">
          <p class="whitespace-pre-line text-sm leading-relaxed text-ink-600">{{ lesson.shortReading.vietnamese }}</p>
        </template>
        <p v-else class="mt-4 text-xs text-ink-400">Bật “Nghĩa” ở trên để xem bản dịch tiếng Việt.</p>
      </div>
      <p v-else class="text-ink-400">Bài này không có đoản văn riêng.</p>
    </section>

    <section v-else-if="activeTab === 'practice'">
      <LessonPractice :lesson="lesson" />
    </section>
    </div>

    <nav class="mt-6 grid gap-3 border-t border-paper-line pt-6 sm:grid-cols-2" aria-label="Chuyển bài">
      <NuxtLink
        v-if="siblings.prev"
        :to="`/lessons/${siblings.prev.id}`"
        class="rounded-[22px] border border-paper-line bg-white px-5 py-3.5 transition hover:border-seal-300"
      >
        <span class="block text-xs text-ink-500">← Bài trước · {{ lessonLabel(siblings.prev) }}</span>
        <span class="block truncate font-hanzi text-lg font-semibold text-ink-800">{{ useSimplifiedChars ? siblings.prev.titleSimplified : siblings.prev.titleTraditional }}</span>
      </NuxtLink>
      <span v-else />
      <NuxtLink
        v-if="siblings.next"
        :to="`/lessons/${siblings.next.id}`"
        class="rounded-[22px] border border-paper-line bg-white px-5 py-3.5 text-right transition hover:border-seal-300"
      >
        <span class="block text-xs text-ink-500">Bài sau · {{ lessonLabel(siblings.next) }} →</span>
        <span class="block truncate font-hanzi text-lg font-semibold text-ink-800">{{ useSimplifiedChars ? siblings.next.titleSimplified : siblings.next.titleTraditional }}</span>
      </NuxtLink>
    </nav>
  </div>
</template>
