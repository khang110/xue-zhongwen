<script setup lang="ts">
import { books, lessons } from '../data/lessons'
import type { BookId, Lesson } from '../../types/lesson'
import type { VocabItem } from '../../types/vocab'
import type { SrsStats } from '../../types/srs'

const { getStats } = useSrsStorage()
const { user } = useUserSession()
const useSimplifiedChars = useSimplified()

const availableLessons = computed(() => lessons.filter((l) => l.status === 'available'))
const stats = ref<Record<string, SrsStats>>({})
const loaded = ref(false)
const selectedBook = ref<BookId>('B3')
const greeting = ref('Xin chào')
const totalDueToday = computed(() => Object.values(stats.value).reduce((sum, s) => sum + s.dueToday, 0))

/** Từ của ngày: chọn cố định theo ngày, chỉ chạy ở client để không lệch múi giờ khi hydrate. */
const wordOfDay = ref<VocabItem | null>(null)

onMounted(async () => {
  const h = new Date().getHours()
  greeting.value = h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'
  const pool = availableLessons.value.flatMap((l) =>
    l.vocab.filter((v) => !v.traditional.includes('…') && [...v.traditional].length <= 4)
  )
  if (pool.length) {
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000)
    wordOfDay.value = pool[day % pool.length] ?? null
  }
  try {
    await Promise.all(
      availableLessons.value.map(async (lesson) => {
        stats.value[lesson.id] = await getStats(lesson.vocab.map((v) => v.id))
      })
    )
  } finally {
    loaded.value = true
  }
  // Mở app thì chọn sẵn quyển đang học dở.
  if (continueLesson.value) selectedBook.value = bookOf(continueLesson.value)
})

const wordChars = computed(() => {
  const w = wordOfDay.value
  return w ? [...(useSimplifiedChars.value ? w.simplified : w.traditional)] : []
})

function percentFor(lessonId: string): number {
  const s = stats.value[lessonId]
  if (!s || s.total === 0) return 0
  return Math.round((s.learned / s.total) * 100)
}

/** Đã học ít nhất một từ ở đâu đó chưa — để đổi lời mời "Bắt đầu" / "Học tiếp". */
const hasStarted = computed(() => Object.values(stats.value).some((x) => x.learned > 0))
const displayName = computed(() => user.value?.name ?? user.value?.email?.split('@')[0] ?? '')

/** Bài đang học dở (đã thuộc một phần) hoặc bài khả dụng đầu tiên. */
const continueLesson = computed<Lesson | undefined>(
  () =>
    availableLessons.value.find((l) => {
      const s = stats.value[l.id]
      return s && s.learned > 0 && s.learned < s.total
    }) ?? availableLessons.value[0]
)

/** Mỗi quyển: các bài đã có (hiện thành mục lục) + dòng báo các bài chưa nhập liệu + tổng từ đã thuộc. */
const shelves = computed(() =>
  books.map((book) => {
    const all = lessons.filter((l) => bookOf(l) === book.id)
    const ready = all.filter((l) => l.status === 'available')
    const pending = all.filter((l) => l.status !== 'available')
    const learned = ready.reduce((sum, l) => sum + (stats.value[l.id]?.learned ?? 0), 0)
    const total = ready.reduce((sum, l) => sum + l.vocab.length, 0)
    const nums = pending.map((l) => l.number)
    const pendingLabel = !nums.length
      ? ''
      : nums.length === 1
        ? `Bài ${nums[0]} sắp có`
        : `Bài ${nums[0]}–${nums[nums.length - 1]} sắp có`
    return { book, ready, learned, total, pendingLabel }
  })
)
</script>

<template>
  <div class="flex flex-col gap-12 pt-6">
    <!-- Hôm nay: ba việc rõ ràng -->
    <section class="flex flex-col gap-5">
      <h1 class="font-heading text-[clamp(28px,4.5vw,40px)] font-bold leading-tight text-ink-800">
        {{ greeting }}, {{ displayName }}
      </h1>

      <div class="grid gap-4 md:grid-cols-[1.1fr_1.1fr_1fr]">
        <!-- 1. Ôn tập -->
        <NuxtLink
          to="/review"
          class="group flex min-h-[136px] flex-col justify-between gap-4 rounded-[28px] bg-seal-600 p-6 text-paper transition hover:bg-seal-700"
        >
          <span class="flex flex-col gap-1">
            <span class="text-sm font-semibold text-seal-100">Ôn tập</span>
            <span class="font-heading text-[26px] font-bold leading-tight">
              <template v-if="!loaded">Đang tải…</template>
              <template v-else-if="totalDueToday > 0">{{ totalDueToday }} thẻ đang chờ bạn ôn</template>
              <template v-else>Hôm nay bạn đã ôn xong</template>
            </span>
          </span>
          <span class="inline-flex w-fit items-center rounded-full bg-paper px-5 py-2.5 text-sm font-bold text-seal-700 transition group-hover:bg-white">
            {{ totalDueToday > 0 ? 'Bắt đầu ôn' : 'Học thẻ mới' }}
          </span>
        </NuxtLink>

        <!-- 2. Học tiếp -->
        <NuxtLink
          v-if="continueLesson"
          :to="`/lessons/${continueLesson.id}`"
          class="group flex min-h-[136px] flex-col justify-between gap-4 rounded-[28px] border border-paper-line bg-white p-6 transition hover:border-seal-300"
        >
          <span class="flex flex-col gap-1">
            <span class="text-sm font-semibold text-ink-500">{{ hasStarted ? 'Học tiếp' : 'Bắt đầu học' }} · {{ lessonLabel(continueLesson) }}</span>
            <span class="font-hanzi text-[26px] font-bold leading-tight text-ink-800 group-hover:text-seal-700">
              {{ useSimplifiedChars ? continueLesson.titleSimplified : continueLesson.titleTraditional }}
            </span>
            <span class="text-sm text-ink-500">{{ continueLesson.titleVi }}</span>
          </span>
          <span class="flex items-center gap-3">
            <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-line">
              <span class="block h-full rounded-full bg-jade-500" :style="{ width: `${percentFor(continueLesson.id)}%` }" />
            </span>
            <span class="inline-flex shrink-0 items-center rounded-full bg-ink-800 px-5 py-2.5 text-sm font-bold text-paper transition group-hover:bg-seal-700">Vào bài</span>
          </span>
        </NuxtLink>

        <!-- 3. Từ hôm nay -->
        <div v-if="wordOfDay" class="flex min-h-[136px] flex-col justify-between gap-4 rounded-[28px] border border-paper-line bg-white p-6">
          <span class="text-sm font-semibold text-ink-500">Từ hôm nay</span>
          <div class="flex items-center gap-3">
            <div class="flex shrink-0 gap-1.5">
              <div v-for="(ch, i) in wordChars" :key="i" class="tianzige w-[52px]">
                <span class="font-hanzi text-[30px] font-medium leading-none text-ink-800">{{ ch }}</span>
              </div>
            </div>
            <div class="flex min-w-0 flex-col">
              <span class="flex items-center gap-1.5">
                <span class="truncate font-pinyin text-lg font-semibold text-seal-700">{{ wordOfDay.pinyin }}</span>
                <SpeakerButton :text="wordOfDay.traditional" :simplified-text="wordOfDay.simplified" size="sm" />
              </span>
              <span class="text-sm text-ink-600">{{ wordOfDay.meaningVi }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mục lục các quyển -->
    <section class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Chọn quyển">
        <button
          v-for="shelf in shelves"
          :key="shelf.book.id"
          type="button"
          role="tab"
          :aria-selected="selectedBook === shelf.book.id"
          class="rounded-full border-[1.5px] px-5 py-2 text-[15px] font-bold transition"
          :class="selectedBook === shelf.book.id ? 'border-seal-600 bg-seal-600 text-paper' : 'border-paper-line bg-white text-ink-700 hover:border-seal-300'"
          @click="selectedBook = shelf.book.id"
        >
          {{ shelf.book.titleVi }}
          <span class="ml-1 font-hanzi text-[13px] font-medium opacity-80">{{ shelf.book.titleZh.replace('當代中文課程 ', '第') }}冊</span>
        </button>
      </div>

      <template v-for="shelf in shelves" :key="shelf.book.id">
      <div v-if="shelf.book.id === selectedBook" class="flex flex-col gap-4">
      <header class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div class="flex flex-wrap items-baseline gap-x-3">
          <h2 class="font-hanzi text-[28px] font-bold text-ink-800">{{ shelf.book.titleZh }}</h2>
          <span class="text-sm text-ink-500">{{ shelf.book.titleVi }}<template v-if="shelf.book.level"> · {{ shelf.book.level }}</template></span>
        </div>
        <span class="text-sm text-ink-500">{{ shelf.learned }}/{{ shelf.total }} từ đã thuộc</span>
      </header>

      <ol class="grid gap-px overflow-hidden rounded-[28px] border border-paper-line bg-paper-line md:grid-cols-2">
        <li
          v-for="(lesson, i) in shelf.ready"
          :key="lesson.id"
          class="bg-white"
          :class="{ 'md:col-span-2': shelf.ready.length % 2 === 1 && i === shelf.ready.length - 1 }"
        >
          <NuxtLink
            :to="`/lessons/${lesson.id}`"
            class="flex items-center gap-4 px-5 py-4 transition hover:bg-paper"
          >
            <span
              class="seal-mark h-9 w-9 shrink-0 font-pinyin text-[15px] font-semibold"
              :class="percentFor(lesson.id) >= 100 ? 'bg-jade-500 text-paper' : 'text-seal-600'"
            >{{ lesson.number }}</span>
            <span class="min-w-0 flex-1">
              <span class="block truncate font-hanzi text-lg font-semibold leading-snug text-ink-800">
                {{ useSimplifiedChars ? lesson.titleSimplified : lesson.titleTraditional }}
              </span>
              <span class="block truncate text-sm text-ink-500">{{ lesson.titleVi }}</span>
              <span class="mt-2 flex items-center gap-2.5">
                <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-line">
                  <span class="block h-full rounded-full bg-jade-500" :style="{ width: `${percentFor(lesson.id)}%` }" />
                </span>
                <span class="w-14 shrink-0 text-right text-xs tabular-nums text-ink-500">
                  {{ stats[lesson.id] ? `${stats[lesson.id]!.learned}/${stats[lesson.id]!.total}` : '' }}
                </span>
              </span>
            </span>
            <span
              v-if="(stats[lesson.id]?.dueToday ?? 0) > 0"
              class="shrink-0 rounded-full bg-seal-50 px-2.5 py-1 text-xs font-semibold text-seal-800"
            >{{ stats[lesson.id]!.dueToday }} đến hạn</span>
          </NuxtLink>
        </li>
      </ol>
      <p v-if="shelf.pendingLabel" class="text-sm text-ink-400">{{ shelf.pendingLabel }}</p>
      </div>
      </template>
    </section>
  </div>
</template>
