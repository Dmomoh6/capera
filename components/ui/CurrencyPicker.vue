<template>
  <div class="w-full">
    <label v-if="label" class="label-base">{{ label }}</label>
    <div class="relative" ref="dropdownRef">
      <button
        type="button"
        :disabled="disabled"
        :class="[
          'w-full flex items-center gap-3 px-4 py-3 bg-white border rounded-xl text-left',
          'transition-all duration-200',
          disabled
            ? 'opacity-60 cursor-not-allowed bg-gray-50'
            : 'hover:border-gray-300',
          isOpen && !disabled
            ? 'border-brand-400 ring-2 ring-brand-400/20'
            : 'border-gray-200',
        ]"
        @click="
          () => {
            if (!disabled) isOpen = !isOpen
          }
        "
      >
        <span v-if="selectedCurrency" class="text-xl leading-none">{{
          selectedCurrency.flag || "₿"
        }}</span>
        <div v-if="selectedCurrency" class="flex-1 min-w-0">
          <span class="text-sm font-semibold text-gray-900">{{
            selectedCurrency.code
          }}</span>
        </div>
        <span v-else class="flex-1 text-sm text-gray-400">Select currency</span>
        <svg
          :class="[
            'w-4 h-4 text-gray-400 transition-transform duration-200',
            isOpen ? 'rotate-180' : '',
          ]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <Transition name="fade-in-down">
        <div
          v-if="isOpen"
          class="absolute z-50 w-full mt-1.5 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
        >
          <div class="p-2 border-b border-gray-100">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search currencies..."
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-brand-400"
              @click.stop
            />
          </div>
          <div class="max-h-60 overflow-y-auto py-1">
            <div v-if="filteredFiat.length" class="px-3 py-1.5">
              <span
                class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider"
                >Fiat Currencies</span
              >
            </div>
            <button
              v-for="currency in filteredFiat"
              :key="currency.code"
              type="button"
              :class="[
                'w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors',
                currency.code === modelValue
                  ? 'bg-brand-50 text-brand-700'
                  : 'hover:bg-gray-50',
                excludeCodes.includes(currency.code)
                  ? 'opacity-30 pointer-events-none'
                  : '',
              ]"
              @click="select(currency.code)"
            >
              <span class="text-lg">{{ currency.flag }}</span>
              <div class="flex-1 flex-wrap gap-2 flex items-center">
                <span class="text-sm font-medium">{{ currency.code }}</span>
                <span class="text-xs text-gray-500 ml-2">{{
                  currency.name
                }}</span>
              </div>
              <svg
                v-if="currency.code === modelValue"
                class="w-4 h-4 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </button>

            <div
              v-if="filteredStablecoins.length"
              class="px-3 py-1.5 mt-1 border-t border-gray-100"
            >
              <span
                class="text-[10px] font-semibold text-gray-400 uppercase tracking-wider"
                >Stablecoins</span
              >
            </div>
            <button
              v-for="currency in filteredStablecoins"
              :key="currency.code"
              type="button"
              :class="[
                'w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors',
                currency.code === modelValue
                  ? 'bg-brand-50 text-brand-700'
                  : 'hover:bg-gray-50',
                excludeCodes.includes(currency.code)
                  ? 'opacity-30 pointer-events-none'
                  : '',
              ]"
              @click="select(currency.code)"
            >
              <span
                class="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600"
                >{{ currency.code.charAt(0) }}</span
              >
              <div class="flex-1 flex-wrap gap-2 flex">
                <span class="text-sm font-medium">{{ currency.code }}</span>
                <span class="text-xs text-gray-500 ml-2">{{
                  currency.name
                }}</span>
              </div>
              <!-- <span
                v-if="currency.network"
                class="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded"
                >{{ currency.network }}</span
              > -->
              <svg
                v-if="currency.code === modelValue"
                class="w-4 h-4 text-brand-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </button>

            <div
              v-if="!filteredFiat.length && !filteredStablecoins.length"
              class="px-3 py-6 text-center text-sm text-gray-400"
            >
              No currencies found
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onClickOutside } from "@vueuse/core"
import { useRatesStore } from "~/stores/rates"
import type { Currency } from "~/types"

interface Props {
  modelValue: string
  label?: string
  exclude?: string[]
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  exclude: () => [],
  disabled: false,
})

const emit = defineEmits(["update:modelValue"])

const ratesStore = useRatesStore()
const isOpen = ref(false)
const searchQuery = ref("")
const dropdownRef = ref<HTMLElement>()

onClickOutside(dropdownRef, () => {
  isOpen.value = false
})

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) isOpen.value = false
  },
)

const excludeCodes = computed(() => props.exclude)

const selectedCurrency = computed((): Currency | undefined => {
  return ratesStore.currencies.find((c) => c.code === props.modelValue)
})

const filteredFiat = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return ratesStore.fiatCurrencies.filter(
    (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q),
  )
})

const filteredStablecoins = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return ratesStore.stablecoinCurrencies.filter(
    (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q),
  )
})

function select(code: string) {
  if (!excludeCodes.value.includes(code)) {
    emit("update:modelValue", code)
    isOpen.value = false
    searchQuery.value = ""
  }
}
</script>

<style scoped>
.fade-in-down-enter-active {
  transition: all 0.2s ease-out;
}
.fade-in-down-leave-active {
  transition: all 0.15s ease-in;
}
.fade-in-down-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}
.fade-in-down-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
