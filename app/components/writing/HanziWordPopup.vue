<script setup lang="ts">
import type HanziWriter from 'hanzi-writer'

const props = withDefaults(defineProps<{ word: string; size?: number }>(), { size: 120 })

const { create } = useHanziWriter()
const chars = computed(() => [...props.word].filter((c) => /\p{Script=Han}/u.test(c)))
const boxes = ref<HTMLElement[]>([])

let writers: HanziWriter[] = []
let alive = true
let run = 0

/** Viết lần lượt từng chữ của từ, nghỉ một nhịp rồi lặp lại cho tới khi popup đóng. */
function animateAll() {
  const my = ++run
  const loop = (i: number) => {
    if (!alive || my !== run) return
    if (i >= writers.length) {
      setTimeout(() => {
        if (!alive || my !== run) return
        writers.forEach((w) => w.hideCharacter({ duration: 0 }))
        loop(0)
      }, 1200)
      return
    }
    writers[i]!.animateCharacter({ onComplete: () => loop(i + 1) })
  }
  writers.forEach((w) => w.hideCharacter({ duration: 0 }))
  loop(0)
}

onMounted(() => {
  writers = chars.value.map((c, i) => create(boxes.value[i]!, c, props.size))
  animateAll()
})

onBeforeUnmount(() => {
  alive = false
})
</script>

<template>
  <div class="flex max-w-[520px] flex-wrap gap-2 rounded-2xl border border-paper-line bg-white p-3 shadow-lg">
    <div
      v-for="(c, i) in chars"
      :key="`${word}-${i}`"
      :ref="(el) => { if (el) boxes[i] = el as HTMLElement }"
      class="rounded-xl border border-ink-200 bg-[#faf9f5]"
      :style="{ width: `${size}px`, height: `${size}px` }"
    />
  </div>
</template>
