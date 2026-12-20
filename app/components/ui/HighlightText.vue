<script setup lang="ts">
/** Hiển thị văn bản, tô nổi đoạn [start, end) (vd chữ đang được đọc). */
const props = defineProps<{
  text: string
  range?: [number, number] | null
}>()

const parts = computed(() => {
  const r = props.range
  if (!r || r[0] < 0 || r[1] <= r[0] || r[1] > props.text.length) return null
  return { before: props.text.slice(0, r[0]), mid: props.text.slice(r[0], r[1]), after: props.text.slice(r[1]) }
})
</script>

<template>
  <template v-if="parts">{{ parts.before }}<mark class="rounded bg-seal-100 px-px text-seal-800">{{ parts.mid }}</mark>{{ parts.after }}</template>
  <template v-else>{{ text }}</template>
</template>
