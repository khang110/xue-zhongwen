<script setup lang="ts">
defineProps<{
  number: number
  label?: string
}>()
</script>

<template>
  <span
    class="mt-1 flex h-[30px] min-w-[30px] px-1.5 shrink-0 items-center justify-center rounded-full bg-seal-100 font-heading text-[13px] text-seal-800"
  >
    {{ label ?? number }}
  </span>
</template>
