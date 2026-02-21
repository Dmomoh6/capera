<template>
  <div class="animate-fade-in space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Transaction History</h1>
        <p class="text-sm text-gray-500 mt-1">View and manage all your transactions</p>
      </div>
      <NuxtLink to="/send">
        <UiAppButton size="sm">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          New Transfer
        </UiAppButton>
      </NuxtLink>
    </div>

    <div class="card overflow-hidden">
      <!-- Filters -->
      <div class="p-4 sm:p-6 border-b border-gray-100">
        <HistoryTransactionFilters
          :search="filters.search"
          :status="filters.status"
          :currency="filters.currency"
          :currencies="availableCurrencies"
          @update:search="onSearch"
          @update:status="onStatusFilter"
          @update:currency="onCurrencyFilter"
        />
      </div>

      <!-- Loading -->
      <div v-if="transactionStore.loading" class="p-6">
        <div class="space-y-1">
          <div v-for="i in 5" :key="i" class="flex items-center gap-3 py-4">
            <div class="w-10 h-10 rounded-full skeleton" />
            <div class="flex-1 space-y-1.5">
              <div class="h-4 w-40 skeleton" />
              <div class="h-3 w-28 skeleton" />
            </div>
            <div class="space-y-1.5 text-right">
              <div class="h-4 w-24 skeleton ml-auto" />
              <div class="h-3 w-16 skeleton ml-auto" />
            </div>
          </div>
        </div>
      </div>

      <!-- Transaction List -->
      <div v-else-if="transactionStore.hasTransactions" class="px-4 sm:px-6 divide-y divide-gray-50">
        <TransitionGroup name="list">
          <HistoryTransactionRow
            v-for="tx in transactionStore.transactions"
            :key="tx.id"
            :tx="tx"
          />
        </TransitionGroup>
      </div>

      <!-- Empty State -->
      <div v-else class="p-6">
        <UiAppEmptyState
          title="No transactions found"
          description="Try adjusting your filters or send your first transfer."
        >
          <template #action>
            <div class="flex gap-3 justify-center">
              <UiAppButton v-if="hasActiveFilters" variant="secondary" size="sm" @click="clearFilters">
                Clear Filters
              </UiAppButton>
              <NuxtLink to="/send">
                <UiAppButton size="sm">Send Money</UiAppButton>
              </NuxtLink>
            </div>
          </template>
        </UiAppEmptyState>
      </div>

      <!-- Pagination -->
      <div v-if="transactionStore.pagination.totalPages > 1" class="p-4 sm:p-6 border-t border-gray-100 bg-gray-50/50">
        <HistoryTransactionPagination
          :page="transactionStore.pagination.page"
          :total-pages="transactionStore.pagination.totalPages"
          :total="transactionStore.pagination.total"
          :page-size="transactionStore.pagination.pageSize"
          @change="transactionStore.setPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTransactionStore } from '~/stores/transaction'
import { useRatesStore } from '~/stores/rates'
import { useDebounceFn } from '@vueuse/core'

const transactionStore = useTransactionStore()
const ratesStore = useRatesStore()

const filters = reactive({
  search: '',
  status: 'all',
  currency: '',
})

const availableCurrencies = computed(() => {
  return ratesStore.currencies.map(c => c.code)
})

const hasActiveFilters = computed(() => {
  return filters.search || filters.status !== 'all' || filters.currency
})

const debouncedSearch = useDebounceFn((val: string) => {
  transactionStore.setFilters({ search: val })
}, 300)

function onSearch(val: string) {
  filters.search = val
  debouncedSearch(val)
}

function onStatusFilter(val: string) {
  filters.status = val
  transactionStore.setFilters({
    status: val as import("~/types").TransactionFilters["status"],
  })
}

function onCurrencyFilter(val: string) {
  filters.currency = val
  transactionStore.setFilters({ currency: val })
}

function clearFilters() {
  filters.search = ''
  filters.status = 'all'
  filters.currency = ''
  transactionStore.resetFilters()
}

onMounted(() => {
  transactionStore.fetchTransactions()
})
</script>
