<template>
  <div class="flex items-center justify-between px-2">
    <p class="text-xs text-gray-500">
      Showing <span class="font-medium">{{ from }}-{{ to }}</span> of <span class="font-medium">{{ total }}</span>
    </p>
    <div class="flex items-center gap-1.5">
      <button
        :disabled="page <= 1"
        class="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        @click="$emit('change', page - 1)"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        v-for="p in visiblePages"
        :key="p"
        :class="[
          'w-8 h-8 rounded-lg text-xs font-medium transition-colors',
          p === page ? 'bg-brand-400 text-white' : 'text-gray-600 hover:bg-gray-100',
        ]"
        @click="$emit('change', p)"
      >
        {{ p }}
      </button>
      <button
        :disabled="page >= totalPages"
        class="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        @click="$emit('change', page + 1)"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  page: number
  totalPages: number
  total: number
  pageSize: number
}>()

defineEmits(['change'])

const from = computed(() => (props.page - 1) * props.pageSize + 1)
const to = computed(() => Math.min(props.page * props.pageSize, props.total))

const visiblePages = computed(() => {
  const pages: number[] = []
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, props.page + 2)
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})
</script>
