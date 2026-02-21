<template>
  <div class="card p-6">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-base font-semibold text-gray-900">Recent Activity</h3>
      <NuxtLink to="/history" class="text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors">
        View all →
      </NuxtLink>
    </div>

    <div v-if="loading" class="space-y-3">
      <div v-for="i in 3" :key="i" class="flex items-center gap-3 py-3">
        <div class="w-9 h-9 rounded-full skeleton" />
        <div class="flex-1 space-y-1.5">
          <div class="h-3.5 w-32 skeleton" />
          <div class="h-3 w-24 skeleton" />
        </div>
        <div class="h-4 w-20 skeleton" />
      </div>
    </div>

    <div v-else-if="transactions.length" class="divide-y divide-gray-50">
      <div
        v-for="tx in transactions"
        :key="tx.id"
        class="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
      >
        <div :class="['w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold', statusBg(tx.status)]">
          {{ tx.recipient.name.charAt(0) }}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-gray-900 truncate">{{ tx.recipient.name }}</p>
          <p class="text-xs text-gray-500">{{ tx.sourceCurrency }} → {{ tx.targetCurrency }}</p>
        </div>
        <div class="text-right">
          <p class="text-sm font-semibold text-gray-900 tabular-nums">
            {{ formatCurrency(tx.sourceAmount, tx.sourceCurrency) }}
          </p>
          <UiAppBadge :color="statusColor(tx.status)" class="mt-0.5">
            {{ tx.status }}
          </UiAppBadge>
        </div>
      </div>
    </div>

    <UiAppEmptyState
      v-else
      title="No transactions yet"
      description="Your recent transactions will appear here."
    />
  </div>
</template>

<script setup lang="ts">
import { transactionService } from '~/services/transactionService'
import type { Transaction, TransactionStatus } from '~/types'
import { formatCurrency } from '~/utils/formatters'

const transactions = ref<Transaction[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await transactionService.getTransactions({
      page: 1,
      pageSize: 5,
      status: 'all',
      search: '',
      currency: '',
    })
    transactions.value = response.data
  }
  catch { /* silent */ }
  finally {
    loading.value = false
  }
})

function statusColor(status: TransactionStatus): 'green' | 'yellow' | 'red' | 'blue' | 'gray' {
  const map: Record<TransactionStatus, 'green' | 'yellow' | 'red' | 'blue' | 'gray'> = {
    pending: 'yellow',
    processing: 'blue',
    completed: 'green',
    failed: 'red',
    cancelled: 'gray',
  }
  return map[status]
}

function statusBg(status: TransactionStatus) {
  const map: Record<string, string> = {
    completed: 'bg-emerald-100 text-emerald-700',
    processing: 'bg-blue-100 text-blue-700',
    pending: 'bg-amber-100 text-amber-700',
    failed: 'bg-red-100 text-red-700',
    cancelled: 'bg-gray-100 text-gray-500',
  }
  return map[status] || 'bg-gray-100 text-gray-500'
}
</script>
