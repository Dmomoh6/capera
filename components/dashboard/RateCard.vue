<template>
  <div class="card-hover p-5 group cursor-pointer" @click="$emit('select', rate.pair)">
    <div class="flex items-center justify-between mb-3">
      <div class="flex items-center gap-2">
        <span class="text-lg">{{ sourceFlag }}</span>
        <svg class="w-3.5 h-3.5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        <span class="text-lg">{{ targetFlag }}</span>
      </div>
      <AppBadge :color="rate.changePercent24h >= 0 ? 'green' : 'red'">
        {{ rate.changePercent24h >= 0 ? '↑' : '↓' }}
        {{ Math.abs(rate.changePercent24h).toFixed(2) }}%
      </AppBadge>
    </div>

    <div class="mb-1">
      <span class="text-xs font-medium text-gray-500 tracking-wide">{{ rate.source }}/{{ rate.target }}</span>
    </div>

    <div class="flex items-baseline gap-2">
      <span class="text-2xl font-bold text-gray-900 tabular-nums">{{ formattedRate }}</span>
    </div>

    <div class="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between text-[11px] text-gray-400">
      <span>H: {{ rate.high24h.toFixed(rate.rate > 100 ? 2 : 4) }}</span>
      <span>L: {{ rate.low24h.toFixed(rate.rate > 100 ? 2 : 4) }}</span>
      <span>Vol: {{ formatVolume(rate.volume24h) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ExchangeRate } from '~/types'
import { CURRENCY_FLAGS } from '~/utils/constants'
import { formatRate } from '~/utils/formatters'

const props = defineProps<{
  rate: ExchangeRate
}>()

defineEmits(['select'])

const sourceFlag = computed(() => CURRENCY_FLAGS[props.rate.source] || '💱')
const targetFlag = computed(() => CURRENCY_FLAGS[props.rate.target] || '💱')
const formattedRate = computed(() => formatRate(props.rate.rate, props.rate.rate > 100 ? 2 : 4))

function formatVolume(vol: number): string {
  if (vol >= 1e9) return `$${(vol / 1e9).toFixed(1)}B`
  if (vol >= 1e6) return `$${(vol / 1e6).toFixed(0)}M`
  return `$${(vol / 1e3).toFixed(0)}K`
}
</script>
