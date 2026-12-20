<script setup lang="ts">
import type { VocabItem } from '../../../types/vocab'
import { breakdownWord } from '../../utils/charBreakdown'

const props = defineProps<{
  item: VocabItem
}>()

const useSimplifiedChars = useSimplified()
const showPinyin = usePinyinVisible()

// Cấu tạo từ: nghĩa gốc từng chữ (chỉ với từ từ 2 chữ Hán trở lên)
const parts = computed(() => breakdownWord(props.item))

const displayChar = computed(() => (useSimplifiedChars.value ? props.item.simplified : props.item.traditional))

// Popup thứ tự nét: hiện khi hover (có trễ nhẹ để tránh chớp), bấm để bật/tắt trên màn hình cảm ứng.
const showWriter = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined
function openWriter() {
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => { showWriter.value = true }, 150)
}
function closeWriter() {
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => { showWriter.value = false }, 100)
}
onBeforeUnmount(() => clearTimeout(hoverTimer))
</script>

<template>
  <article :id="`vocab-${item.id}`" class="scroll-mt-36 rounded-[32px] border border-paper-line bg-white p-[22px]">
    <div class="flex gap-5">
      <div
        class="relative w-20 shrink-0 self-start sm:w-[104px]"
        @mouseenter="openWriter"
        @mouseleave="closeWriter"
      >
        <div
          class="tianzige w-full cursor-pointer"
          title="Rê chuột để xem cách viết"
          @click="showWriter = !showWriter"
        >
          <span class="font-hanzi text-3xl text-ink-900 sm:text-4xl">{{ displayChar }}</span>
        </div>
        <ClientOnly>
          <div v-if="showWriter" class="absolute left-0 top-full z-30 pt-2">
            <HanziWordPopup :word="displayChar" />
          </div>
        </ClientOnly>
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span v-if="showPinyin" class="font-pinyin text-base font-semibold text-seal-700">{{ item.pinyin }}</span>
          <WordClassBadge :word-class="item.wordClass" />
          <SpeakerButton
            size="sm"
            :text="item.traditional"
            :simplified-text="item.simplified"
          />
        </div>

        <p class="mt-2 text-[17px] font-bold text-ink-800">{{ item.meaningVi }}</p>
        <p class="text-[13px] text-ink-500">{{ item.meaningEn }}</p>

        <ul v-if="parts" class="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-ink-500" aria-label="Cấu tạo từ">
          <li v-for="(part, i) in parts" :key="i">
            <span class="font-hanzi text-sm text-ink-800">{{ useSimplifiedChars ? part.simplified : part.traditional }}</span>
            <span v-if="showPinyin && part.pinyin" class="ml-0.5 font-pinyin text-seal-700">{{ part.pinyin }}</span>
            <span class="ml-1">{{ part.gloss }}</span>
          </li>
        </ul>

        <p v-if="item.notes" class="mt-2 rounded-2xl bg-paper px-3.5 py-2.5 text-xs leading-relaxed text-ink-600">
          {{ item.notes }}
        </p>

        <ul v-if="item.examples.length" class="mt-2 space-y-1.5">
          <li v-for="(ex, i) in item.examples" :key="i" class="text-sm leading-relaxed">
            <span class="font-hanzi text-ink-800">{{ useSimplifiedChars ? ex.simplified : ex.traditional }}</span>
            <SpeakerButton size="sm" :text="ex.traditional" :simplified-text="ex.simplified" class="ml-1 align-middle" />
            <br>
            <span class="text-ink-500">{{ ex.vietnamese }}</span>
          </li>
        </ul>

        <div v-if="item.tags?.length" class="mt-2 flex flex-wrap gap-1.5">
          <TagBadge v-for="tag in item.tags" :key="tag" :tag="tag" />
        </div>

        <RelatedWordsPanel :item="item" />
      </div>
    </div>
  </article>
</template>
