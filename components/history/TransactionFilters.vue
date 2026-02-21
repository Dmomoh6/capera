<template>
  <div class="flex flex-col sm:flex-row gap-3">
    <div class="flex-1 relative">
      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        :value="search"
        type="text"
        placeholder="Search by reference or name..."
        class="input-base pl-10 h-10"
        @input="$emit('update:search', ($event.target as HTMLInputElement).value)"
      >
    </div>

    <div class="flex gap-2">
      <select
        :value="status"
        class="input-base appearance-none pr-8 h-10 w-auto min-w-[130px]"
        @change="$emit('update:status', ($event.target as HTMLSelectElement).value)"
      >
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="processing">Processing</option>
        <option value="completed">Completed</option>
        <option value="failed">Failed</option>
        <option value="cancelled">Cancelled</option>
      </select>

      <select
        :value="currency"
        class="input-base appearance-none pr-8 h-10 w-auto min-w-[130px]"
        @change="$emit('update:currency', ($event.target as HTMLSelectElement).value)"
      >
        <option value="">All Currencies</option>
        <option v-for="c in currencies" :key="c" :value="c">{{ c }}</option>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  search: string
  status: string
  currency: string
  currencies: string[]
}>()

defineEmits(['update:search', 'update:status', 'update:currency'])
</script>
