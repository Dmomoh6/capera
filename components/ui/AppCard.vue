<template>
  <div :class="['card', padding, hover ? 'card-hover' : '']">
    <div v-if="title || $slots.header" class="flex items-center justify-between mb-4">
      <div>
        <h3 v-if="title" class="text-base font-semibold text-gray-900">{{ title }}</h3>
        <p v-if="subtitle" class="text-sm text-gray-500 mt-0.5">{{ subtitle }}</p>
      </div>
      <slot name="header" />
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
  subtitle?: string
  hover?: boolean
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hover: false,
  compact: false,
})

const padding = computed(() => props.compact ? 'p-4' : 'p-6')
</script>
