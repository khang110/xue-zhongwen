<script setup lang="ts">
import { lessons } from '../../data/lessons'
import type { Exercise, ExerciseSection } from '../../../types/exercise'
import type { WorkbookProgressEntry } from '../../../types/workbook'
import { summarizeSaved } from '../../utils/workbookSaved'
import { WORKBOOK_SECTION_ORDER, lessonSections, sectionHeading } from '../../utils/exerciseSections'

const { user, clear } = useUserSession()

async function handleLogout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await clear()
  await navigateTo('/login')
}

interface ExerciseMeta {
  exercise: Exercise
  lessonKey: number
  lessonLabel: string
  lessonTitle: string
  headings: Map<string, string>
  /** tên mẫu ngữ pháp, chỉ có ở bài luyện 練習 */
  context?: string
}
const exerciseIndex = new Map<string, ExerciseMeta>()
/** Số thứ tự (1-based) của bài tập trong mục của nó (hoặc trong điểm ngữ pháp, với 練習). */
const sectionPosition = new Map<string, number>()
for (const lesson of lessons) {
  const base = { lessonKey: lessonSortKey(lesson), lessonLabel: lessonLabel(lesson), lessonTitle: lesson.titleVi, headings: new Map(lessonSections(lesson).map((x) => [x.section, x.heading])) }
  for (const section of WORKBOOK_SECTION_ORDER) {
    lesson.workbookExercises
      .filter((ex) => ex.section === section)
      .forEach((ex, i) => sectionPosition.set(ex.id, i + 1))
  }
  for (const ex of lesson.workbookExercises) exerciseIndex.set(ex.id, { exercise: ex, ...base })
  // Bài luyện ngữ pháp (練習) nằm trong từng điểm ngữ pháp, không nằm trong workbookExercises.
  for (const point of lesson.grammar) {
    point.exercises.forEach((ex, i) => {
      sectionPosition.set(ex.id, i + 1)
      exerciseIndex.set(ex.id, { exercise: ex, ...base, context: point.pattern })
    })
  }
}

/** Câu hỏi/đề bài hiển thị trên mỗi dòng, để biết bài đã lưu là bài nào. */
function describeExercise(ex: Exercise | undefined): string {
  if (!ex) return ''
  switch (ex.type) {
    case 'multiple-choice':
      return ex.question
    case 'fill-blank':
      return ex.prompt ?? ex.textWithBlanks
    case 'dialogue-completion':
      return [ex.prompt, ex.turns.filter((t) => !t.isBlank).map((t) => t.text).join(' / ')].filter(Boolean).join(' — ')
    case 'composition':
      return ex.prompt ?? ex.topicVi
    case 'listening':
      return ex.prompt ?? ''
    default:
      return ex.prompt ?? ''
  }
}

/** Thứ tự hiển thị: các mục workbook theo sách, rồi đến luyện ngữ pháp. */
const DISPLAY_ORDER: ExerciseSection[] = [...WORKBOOK_SECTION_ORDER, 'textbook-practice']

const { projection, refresh: refreshStreak } = useStreak()
const { getStats } = useSrsStorage()
const learnedWords = ref(0)
onMounted(async () => {
  refreshStreak()
  try {
    const all = await Promise.all(
      lessons.filter((l) => l.status === 'available').map((l) => getStats(l.vocab.map((v) => v.id)))
    )
    learnedWords.value = all.reduce((sum, s) => sum + s.learned, 0)
  } catch {
    // Thống kê phụ - bỏ qua lỗi mạng.
  }
})

const entries = ref<WorkbookProgressEntry[]>([])
const loading = ref(true)
const failed = ref(false)

async function load() {
  loading.value = true
  failed.value = false
  try {
    entries.value = await $fetch<WorkbookProgressEntry[]>('/api/workbook/all')
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}
onMounted(load)

const groups = computed(() => {
  const byLesson = new Map<number, { label: string; title: string; count: number; bySection: Map<ExerciseSection, ReturnType<typeof toRow>[]>; headings: Map<string, string> }>()
  for (const entry of entries.value) {
    const meta = exerciseIndex.get(entry.exerciseId)
    const key = meta?.lessonKey ?? 999
    const section = meta?.exercise.section ?? 'textbook-practice'
    if (!byLesson.has(key)) {
      byLesson.set(key, { label: meta?.lessonLabel ?? 'Bài đã bị gỡ', title: meta?.lessonTitle ?? '', count: 0, bySection: new Map(), headings: meta?.headings ?? new Map() })
    }
    const g = byLesson.get(key)!
    g.count += 1
    if (!g.bySection.has(section)) g.bySection.set(section, [])
    g.bySection.get(section)!.push(toRow(entry))
  }
  return [...byLesson.entries()]
    .sort((x, y) => x[0] - y[0])
    .map(([key, g]) => ({
      key,
      label: g.label,
      title: g.title,
      count: g.count,
      sections: DISPLAY_ORDER
        .filter((section) => g.bySection.has(section))
        .map((section) => ({
          section,
          label: g.headings.get(section) ?? sectionHeading(section),
          rows: g.bySection.get(section)!.sort((a, b) => a.sortKey - b.sortKey)
        }))
    }))
})

function toRow(entry: WorkbookProgressEntry) {
  const meta = exerciseIndex.get(entry.exerciseId)
  const position = sectionPosition.get(entry.exerciseId) ?? 0
  return {
    exerciseId: entry.exerciseId,
    number: position,
    sortKey: position,
    context: meta?.context,
    question: describeExercise(meta?.exercise),
    savedAtLabel: formatSavedAt(entry.updatedAt),
    summary: summarizeSaved(meta?.exercise, entry.state)
  }
}

/** Xoá cần bấm hai lần để tránh mất bài làm do chạm nhầm. */
const confirmingId = ref<string | null>(null)
function askRemove(exerciseId: string) {
  if (confirmingId.value === exerciseId) {
    confirmingId.value = null
    removeOne(exerciseId)
  } else {
    confirmingId.value = exerciseId
  }
}

async function removeOne(exerciseId: string) {
  try {
    await $fetch('/api/workbook/clear', { method: 'POST', body: { exerciseId } })
    entries.value = entries.value.filter((e) => e.exerciseId !== exerciseId)
  } catch {
    // Bỏ qua — người dùng có thể thử lại.
  }
}

function exportSaved() {
  const payload = {
    exportedAt: new Date().toISOString(),
    account: user.value?.email ?? null,
    count: entries.value.length,
    items: entries.value.map((entry) => {
      const meta = exerciseIndex.get(entry.exerciseId)
      return {
        exerciseId: entry.exerciseId,
        lesson: meta ? `${meta.lessonLabel}: ${meta.lessonTitle}` : null,
        section: meta?.exercise.section ?? null,
        prompt: meta?.exercise.prompt ?? null,
        savedAt: entry.updatedAt,
        answer: entry.state
      }
    })
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `bai-tap-da-luu-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div>
    <header class="mb-8 flex pt-6 flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="font-heading text-[44px] font-bold text-ink-800">{{ user?.name ?? user?.email }}</h1>
        <p class="mt-1 text-ink-500">{{ user?.name ? user.email + ' · ' : '' }}{{ entries.length }} bài tập đã lưu</p>
      </div>
      <div class="flex gap-2">
        <button type="button" class="rounded-full px-4 py-2 text-sm font-semibold text-seal-600 transition hover:bg-seal-50" @click="handleLogout">
          Đăng xuất
        </button>
      </div>
    </header>

    <section class="mb-10 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
      <div class="flex flex-col gap-1 rounded-[32px] border border-paper-line bg-seal-100 p-6 text-seal-900">
        <span class="font-heading text-5xl font-bold leading-none text-seal-800">{{ projection?.currentStreak ?? 0 }}</span>
        <span class="font-bold">ngày liên tục</span>
      </div>
      <div class="flex flex-col gap-1 rounded-[32px] border border-paper-line bg-white p-6">
        <span class="font-heading text-5xl font-bold leading-none">{{ projection?.longestStreak ?? 0 }}</span>
        <span class="font-bold">ngày kỷ lục</span>
      </div>
      <div class="flex flex-col gap-1 rounded-[32px] border border-paper-line bg-jade-100 p-6 text-jade-900">
        <span class="font-heading text-5xl font-bold leading-none text-jade-800">{{ learnedWords }}</span>
        <span class="font-bold">từ đã thuộc</span>
      </div>
    </section>

    <p v-if="loading" class="text-sm text-ink-400">Đang tải…</p>
    <p v-else-if="failed" class="text-sm text-seal-600">Không tải được danh sách bài đã lưu.</p>
    <p v-else-if="!entries.length" class="text-sm text-ink-400">
      Chưa có bài tập nào được lưu. Vào tab <span class="font-medium">Bài tập</span> của một bài học rồi bấm “Lưu lại”.
    </p>

    <div v-else class="space-y-4">
      <h2 class="font-heading text-2xl font-bold text-ink-800">Bài tập đã lưu</h2>

      <details
        v-for="(group, gi) in groups"
        :key="group.key"
        :open="gi === 0"
        class="group overflow-hidden rounded-[28px] border border-paper-line bg-white"
      >
        <summary class="flex cursor-pointer list-none items-center gap-3 px-5 py-4 transition hover:bg-paper [&::-webkit-details-marker]:hidden">
          <svg class="shrink-0 text-ink-400 transition group-open:rotate-90" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          <span class="min-w-0 flex-1 truncate text-base font-bold text-ink-800">
            {{ group.label }}<template v-if="group.title">: {{ group.title }}</template>
          </span>
          <span class="shrink-0 rounded-full bg-jade-100 px-2.5 py-0.5 text-xs font-bold text-jade-900">{{ group.count }} bài</span>
        </summary>

        <div class="space-y-5 border-t border-paper-line px-5 py-4">
          <div v-for="sec in group.sections" :key="sec.section">
            <h3 class="mb-2 text-sm font-semibold text-ink-600">
              {{ sec.label }} <span class="font-normal text-ink-400">· {{ sec.rows.length }}</span>
            </h3>
            <ul class="divide-y divide-paper-line rounded-[20px] border border-paper-line">
              <li v-for="row in sec.rows" :key="row.exerciseId" class="flex items-start gap-3 px-4 py-3">
                <span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-seal-100 font-heading text-xs text-seal-800">{{ row.number || '·' }}</span>

                <div class="min-w-0 flex-1 space-y-1.5">
                  <p v-if="row.context" class="font-hanzi text-xs font-semibold text-seal-700">{{ row.context }}</p>
                  <p v-if="row.question" class="line-clamp-2 whitespace-pre-line text-xs text-ink-500">{{ row.question }}</p>

                  <p v-if="row.summary.freeText !== undefined" class="whitespace-pre-line font-hanzi text-sm text-ink-800">
                    {{ row.summary.freeText || '(chưa viết)' }}
                  </p>
                  <p v-else class="flex flex-wrap gap-x-4 gap-y-0.5 text-sm">
                    <span v-for="(ln, i) in row.summary.lines" :key="i">
                      <span v-if="ln.label" class="text-ink-400">{{ ln.label }}: </span>
                      <span class="font-hanzi text-ink-800">{{ ln.value }}</span>
                    </span>
                  </p>
                  <p class="text-[11px] text-ink-400">Lưu lúc {{ row.savedAtLabel }}</p>
                </div>

                <div class="flex shrink-0 flex-col items-end gap-1.5">
                  <span
                    v-if="row.summary.score"
                    class="rounded-full px-2 py-0.5 text-xs font-bold"
                    :class="row.summary.score === 'Sai' ? 'bg-seal-50 text-seal-800' : 'bg-jade-100 text-jade-900'"
                  >{{ row.summary.score }}</span>
                  <button
                    type="button"
                    class="rounded-full px-2.5 py-0.5 text-xs font-semibold transition"
                    :class="confirmingId === row.exerciseId ? 'bg-seal-600 text-paper' : 'text-ink-400 hover:bg-seal-50 hover:text-seal-700'"
                    @click="askRemove(row.exerciseId)"
                    @blur="confirmingId = null"
                  >
                    {{ confirmingId === row.exerciseId ? 'Xoá thật?' : 'Xoá' }}
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </details>

      <div class="flex justify-end">
        <button
          type="button"
          :disabled="!entries.length"
          class="rounded-full border border-paper-line px-4 py-2 text-sm font-semibold text-ink-800 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-40"
          @click="exportSaved"
        >
          Xuất bài đã lưu (JSON)
        </button>
      </div>
    </div>
  </div>
</template>
