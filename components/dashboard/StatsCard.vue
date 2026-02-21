<template>
  <div class="card p-5">
    <div class="flex items-center gap-3">
      <div :class="['w-10 h-10 rounded-xl flex items-center justify-center', bgColor]">
        <slot name="icon" />
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">{{ label }}</p>
        <p class="text-xl font-bold text-gray-900 mt-0.5 tabular-nums">{{ value }}</p>
      </div>
      <div v-if="change" :class="['text-xs font-medium', change >= 0 ? 'text-emerald-600' : 'text-red-500']">
        {{ change >= 0 ? '+' : '' }}{{ change }}%
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: string | number
  bgColor?: string
  change?: number
}>()
</script>
