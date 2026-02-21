<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between text-sm">
      <span class="text-gray-500">Quote expires in</span>
      <span :class="['font-mono font-semibold tabular-nums', urgencyColor]">
        {{ formattedTime }}
      </span>
    </div>
    <div class="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        :class="['h-full rounded-full transition-all duration-1000 ease-linear', barColor]"
        :style="{ width: `${percent}%` }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  seconds: number
  percent: number
}>()

const formattedTime = computed(() => {
  const m = Math.floor(props.seconds / 60)
  const s = props.seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
})

const urgencyColor = computed(() => {
  if (props.seconds <= 15) return 'text-red-500'
  if (props.seconds <= 30) return 'text-amber-500'
  return 'text-gray-900'
})

const barColor = computed(() => {
  if (props.percent <= 15) return 'bg-red-500'
  if (props.percent <= 30) return 'bg-amber-500'
  return 'bg-brand-400'
})
</script>
