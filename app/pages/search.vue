<script setup lang="ts">
import { getAllVocab, getLessonById } from '../data/lessons'
import { lessonLabel } from '../utils/lessonLabel'
import { searchVocab } from '../utils/vocabSearch'

const route = useRoute()
const router = useRouter()
const useSimplifiedChars = useSimplified()

const allVocab = getAllVocab()
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const results = computed(() => searchVocab(allVocab, query.value))

watch(query, (q) => {
  router.replace({ query: q.trim() ? { q } : {} })
})

function labelOf(lessonId: string): string {
  const l = getLessonById(lessonId)
  return l ? lessonLabel(l) : lessonId
}
</script>

<template>
  <div class="flex flex-col gap-6 pt-6">
    <div class="max-w-[640px]">
      <h1 class="font-heading text-[44px] font-bold text-ink-800">Tìm từ</h1>
      <p class="mt-2 text-ink-500">Tìm trong {{ allVocab.length }} từ vựng của mọi bài, theo chữ Hán, pinyin (không cần dấu) hoặc nghĩa.</p>
    </div>

    <input
      v-model="query"
      type="search"
      autofocus
      placeholder="Vd: 學習, xuexi, học tập, study..."
      class="min-h-12 w-full max-w-[480px] rounded-full border border-paper-line bg-white px-5 text-[15px] outline-none focus:border-seal-600"
    >

    <p v-if="query.trim()" class="text-sm text-ink-500">{{ results.length }} kết quả</p>

    <ul class="grid gap-3 sm:grid-cols-2">
      <li v-for="item in results" :key="item.id">
        <NuxtLink
          :to="`/lessons/${item.lessonId}#vocab-${item.id}`"
          class="flex items-center gap-4 rounded-[22px] border border-paper-line bg-white px-5 py-3 transition hover:border-seal-300"
        >
          <span class="font-hanzi text-3xl text-ink-900">{{ useSimplifiedChars ? item.simplified : item.traditional }}</span>
          <span class="min-w-0 flex-1">
            <span class="block font-pinyin text-sm font-semibold text-seal-700">{{ item.pinyin }}</span>
            <span class="block truncate font-semibold text-ink-800">{{ item.meaningVi }}</span>
            <span class="block truncate text-xs text-ink-500">{{ item.meaningEn }}</span>
          </span>
          <span class="shrink-0 rounded-full bg-paper px-2.5 py-1 text-xs text-ink-500">{{ labelOf(item.lessonId) }}</span>
        </NuxtLink>
      </li>
    </ul>

    <p v-if="query.trim() && !results.length" class="mt-6 text-center text-ink-400">Không tìm thấy từ nào phù hợp.</p>
  </div>
</template>
