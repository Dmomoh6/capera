<template>
  <div class="flex items-center gap-3 sm:gap-4 py-4 hover:bg-gray-50/50 px-4 sm:px-6 -mx-4 sm:-mx-6 transition-colors cursor-pointer rounded-lg group">
    <!-- Avatar -->
    <div :class="['w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-transform group-hover:scale-105', avatarColor]">
      {{ tx.recipient.name.charAt(0) }}
    </div>

    <!-- Details -->
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2">
        <p class="text-sm font-medium text-gray-900 truncate">{{ tx.recipient.name }}</p>
        <UiAppBadge :color="statusColor" :dot="true">
          {{ tx.status }}
        </UiAppBadge>
      </div>
      <div class="flex items-center gap-2 mt-0.5">
        <span class="text-xs text-gray-500">{{ tx.sourceCurrency }} → {{ tx.targetCurrency }}</span>
        <span class="text-xs text-gray-300">•</span>
        <span class="text-xs text-gray-400 font-mono">{{ tx.reference }}</span>
      </div>
    </div>

    <!-- Amount & Date -->
    <div class="text-right flex-shrink-0">
      <p class="text-sm font-semibold text-gray-900 tabular-nums">
        {{ formatCurrency(tx.sourceAmount, tx.sourceCurrency) }}
      </p>
      <p class="text-xs text-gray-400 mt-0.5">{{ formatDate(tx.createdAt) }}</p>
    </div>

    <!-- Arrow -->
    <svg class="w-4 h-4 text-gray-300 flex-shrink-0 hidden sm:block group-hover:text-gray-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import type { Transaction, TransactionStatus } from '~/types'
import { formatCurrency, formatDate } from '~/utils/formatters'

const props = defineProps<{
  tx: Transaction
}>()

const statusColor = computed((): 'green' | 'yellow' | 'red' | 'blue' | 'gray' => {
  const map: Record<TransactionStatus, 'green' | 'yellow' | 'red' | 'blue' | 'gray'> = {
    pending: 'yellow',
    processing: 'blue',
    completed: 'green',
    failed: 'red',
    cancelled: 'gray',
  }
  return map[props.tx.status]
})

const avatarColor = computed(() => {
  const map: Record<string, string> = {
    completed: 'bg-emerald-100 text-emerald-700',
    processing: 'bg-blue-100 text-blue-700',
    pending: 'bg-amber-100 text-amber-700',
    failed: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-500',
  }
  return map[props.tx.status] || 'bg-gray-100 text-gray-500'
})
</script>
