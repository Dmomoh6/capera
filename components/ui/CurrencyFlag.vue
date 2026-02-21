<template>
  <component
    :is="tag"
    v-if="flagUrl"
    class="inline-flex flex-shrink-0 overflow-hidden rounded-sm bg-gray-100"
    :class="sizeClasses"
  >
    <img
      :src="flagUrl"
      :alt="`${currencyCode} flag`"
      :width="flagDimensions.width"
      :height="flagDimensions.height"
      loading="lazy"
      decoding="async"
      class="h-full w-full object-cover"
    />
  </component>
  <span
    v-else
    class="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600"
    :class="fallbackClasses"
  >
    {{ currencyCode.charAt(0) }}
  </span>
</template>

<script setup lang="ts">
import { getCurrencyFlagUrl, type FlagSize } from '~/utils/constants'

const props = withDefaults(
  defineProps<{
    /** ISO 4217 currency code (e.g. USD, EUR, NGN) */
    currencyCode: string
    /** FlagCDN size for fiat currencies */
    size?: FlagSize
    /** HTML tag for the wrapper (fiat only). Use 'span' for inline, 'div' for block. */
    tag?: 'span' | 'div'
  }>(),
  {
    size: '24x18',
    tag: 'span',
  },
)

const flagUrl = computed(() => getCurrencyFlagUrl(props.currencyCode, props.size))

const flagDimensions = computed(() => {
  const [w, h] = props.size.split('x').map(Number)
  return { width: w, height: h }
})

const sizeClasses = computed(() => {
  const classes: Record<FlagSize, string> = {
    '16x12': 'h-3 w-4 min-w-4',
    '24x18': 'h-[18px] w-6 min-w-6',
    '32x24': 'h-6 w-8 min-w-8',
    '48x36': 'h-9 w-12 min-w-12',
  }
  return classes[props.size]
})

const fallbackClasses = computed(() => {
  const classes: Record<FlagSize, string> = {
    '16x12': 'h-4 w-4 text-[10px] font-semibold',
    '24x18': 'h-6 w-6 text-xs font-semibold',
    '32x24': 'h-7 w-7 text-sm font-semibold',
    '48x36': 'h-9 w-9 text-base font-semibold',
  }
  return classes[props.size]
})
</script>
