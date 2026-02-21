<template>
  <div class="card p-6">
    <h3 class="text-base font-semibold text-gray-900 mb-4">Quick Convert</h3>

    <div class="space-y-4">
      <div class="flex gap-3">
        <div class="flex-1">
          <UiAppInput
            v-model="amount"
            label="Amount"
            type="number"
            placeholder="0.00"
            :error="amountError"
            :hint="
              !amount ? 'Enter amount to see estimated conversion' : undefined
            "
          >
            <template #prefix>
              <span class="text-gray-500 -ml-1 text-xs font-medium">{{
                source
              }}</span>
            </template>
          </UiAppInput>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <UiCurrencyPicker v-model="source" label="From" :exclude="[target]" />
        <div class="relative mb-4">
          <button
            class="absolute -left-5 top-[38px] z-10 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:shadow-md hover:border-brand-300 transition-all duration-200"
            @click="swap"
          >
            <svg
              class="w-3.5 h-3.5 text-brand-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
          </button>
          <UiCurrencyPicker v-model="target" label="To" :exclude="[source]" />
        </div>
      </div>

      <NuxtLink :to="convertLink">
        <UiAppButton class="w-full" size="lg">
          Get Live Quote
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </UiAppButton>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRatesStore } from "~/stores/rates"
import { validateAmount } from "~/utils/validators"

const ratesStore = useRatesStore()

const amount = ref("")

const amountError = computed(() => {
  if (!amount.value) return undefined
  return validateAmount(amount.value, { required: false }) ?? undefined
})
const source = ref("USD")
const target = ref("NGN")

const convertLink = computed(() => {
  const query: Record<string, string> = { from: source.value, to: target.value }
  if (amount.value && !amountError.value) {
    query.amount = amount.value
  }
  return { path: "/convert", query }
})

function swap() {
  const temp = source.value
  source.value = target.value
  target.value = temp
}
</script>
