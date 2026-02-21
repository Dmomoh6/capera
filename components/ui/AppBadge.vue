<template>
  <span :class="['inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium', colorClasses]">
    <span v-if="dot" :class="['w-1.5 h-1.5 rounded-full', dotColor]" />
    <slot />
  </span>
</template>

<script setup lang="ts">
interface Props {
  color?: 'green' | 'yellow' | 'red' | 'blue' | 'gray' | 'brand'
  dot?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'gray',
  dot: false,
})

const colorClasses = computed(() => {
  const map: Record<string, string> = {
    green: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/10',
    yellow: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/10',
    red: 'bg-red-50 text-red-700 ring-1 ring-red-600/10',
    blue: 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/10',
    gray: 'bg-gray-50 text-gray-600 ring-1 ring-gray-500/10',
    brand: 'bg-brand-50 text-brand-600 ring-1 ring-brand-400/20',
  }
  return map[props.color]
})

const dotColor = computed(() => {
  const map: Record<string, string> = {
    green: 'bg-emerald-500',
    yellow: 'bg-amber-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
    gray: 'bg-gray-400',
    brand: 'bg-brand-400',
  }
  return map[props.color]
})
</script>
