<template>
  <div :class="['flex items-center justify-center', fullPage ? 'min-h-[400px]' : '']">
    <div class="flex flex-col items-center gap-3">
      <div :class="['relative', sizeClass]">
        <div class="absolute inset-0 rounded-full border-2 border-gray-100" />
        <div class="absolute inset-0 rounded-full border-2 border-brand-400 border-t-transparent animate-spin" />
      </div>
      <p v-if="text" class="text-sm text-gray-500 animate-pulse">{{ text }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
  text?: string
  fullPage?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  fullPage: false,
})

const sizeClass = computed(() => {
  const map: Record<string, string> = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }
  return map[props.size]
})
</script>
