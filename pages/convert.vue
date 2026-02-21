<template>
  <div class="max-w-2xl mx-auto animate-fade-in">
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Convert Currency</h1>
      <p class="text-sm text-gray-500 mt-1">
        Get a live quote for your currency exchange
      </p>
    </div>

    <div class="card p-6 sm:p-8">
      <!-- Amount Input -->
      <div class="space-y-5">
        <div>
          <label class="label-base">You send</label>
          <div class="flex gap-3">
            <div class="flex-1">
              <input
                v-model="amount"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                :class="[
                  'input-base text-2xl font-semibold h-14 tabular-nums',
                  amountError ? 'input-error' : '',
                ]"
                :disabled="quoteStore.loading || fieldsDisabled"
                @input="clearAmountError"
              />
            </div>
            <div class="w-40">
              <UiCurrencyPicker
                v-model="sourceCurrency"
                :exclude="[targetCurrency]"
                :disabled="fieldsDisabled"
              />
            </div>
          </div>
          <Transition name="fade">
            <p v-if="amountError" class="mt-1.5 text-xs text-red-500">
              {{ amountError }}
            </p>
          </Transition>
        </div>

        <!-- Swap Button -->
        <div class="flex items-center justify-center">
          <button
            class="w-10 h-10 bg-gray-50 border border-gray-200 rounded-full flex items-center justify-center transition-all duration-200 group disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-gray-50 disabled:hover:border-gray-200"
            :class="{
              'hover:bg-gray-100 hover:border-gray-300 hover:shadow-sm':
                !fieldsDisabled,
            }"
            :disabled="fieldsDisabled"
            @click="swapCurrencies"
          >
            <svg
              class="w-4 h-4 text-gray-500 group-hover:text-brand-500 transition-all duration-200 group-hover:rotate-180"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
          </button>
        </div>

        <!-- Target Amount -->
        <div>
          <label class="label-base">They receive</label>
          <div class="flex gap-3">
            <div class="flex-1">
              <div
                class="input-base text-2xl font-semibold h-14 flex items-center tabular-nums bg-gray-50"
              >
                <span v-if="quoteStore.loading" class="text-gray-400"
                  >Calculating...</span
                >
                <span v-else-if="quoteStore.currentQuote" class="text-gray-900">
                  {{
                    quoteStore.currentQuote.targetAmount.toLocaleString(
                      "en-US",
                      { minimumFractionDigits: 2 },
                    )
                  }}
                </span>
                <span v-else class="text-gray-300">0.00</span>
              </div>
            </div>
            <div class="w-40">
              <UiCurrencyPicker
                v-model="targetCurrency"
                :exclude="[sourceCurrency]"
                :disabled="fieldsDisabled"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Quote Result -->
      <Transition name="slide-up">
        <div
          v-if="quoteStore.currentQuote && !quoteStore.isExpired"
          class="mt-6 space-y-4"
        >
          <!-- Expiry Countdown -->
          <QuoteExpiryCountdown
            :seconds="quoteStore.secondsRemaining"
            :percent="quoteStore.expiryPercent"
          />

          <!-- Rate Details -->
          <div class="bg-gray-50 rounded-xl p-5 space-y-3">
            <div class="flex items-center justify-between text-sm">
              <span class="text-gray-500">Exchange rate</span>
              <span class="font-semibold text-gray-900 tabular-nums">
                1 {{ sourceCurrency }} =
                {{
                  quoteStore.currentQuote.rate.toFixed(
                    quoteStore.currentQuote.rate > 100 ? 2 : 4,
                  )
                }}
                {{ targetCurrency }}
              </span>
            </div>

            <div class="border-t border-gray-200 pt-3 space-y-2">
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-500">Transfer fee</span>
                <span class="text-gray-700 tabular-nums"
                  >{{
                    quoteStore.currentQuote.feeBreakdown.transferFee.toFixed(2)
                  }}
                  {{ sourceCurrency }}</span
                >
              </div>
              <div class="flex items-center justify-between text-sm">
                <span class="text-gray-500">FX markup</span>
                <span class="text-gray-700 tabular-nums"
                  >{{
                    quoteStore.currentQuote.feeBreakdown.fxMarkup.toFixed(2)
                  }}
                  {{ sourceCurrency }}</span
                >
              </div>
              <div
                v-if="quoteStore.currentQuote.feeBreakdown.networkFee > 0"
                class="flex items-center justify-between text-sm"
              >
                <span class="text-gray-500">Network fee</span>
                <span class="text-gray-700 tabular-nums"
                  >{{
                    quoteStore.currentQuote.feeBreakdown.networkFee.toFixed(2)
                  }}
                  {{ sourceCurrency }}</span
                >
              </div>
            </div>

            <div class="border-t border-gray-200 pt-3">
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium text-gray-700"
                  >Total cost</span
                >
                <span class="text-lg font-bold text-gray-900 tabular-nums">
                  {{
                    quoteStore.currentQuote.totalCost.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })
                  }}
                  {{ sourceCurrency }}
                </span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-3">
            <UiAppButton variant="secondary" class="flex-1" @click="resetQuote">
              Cancel
            </UiAppButton>
            <UiAppButton class="flex-1" @click="proceedToSend">
              Continue to Send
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
          </div>
        </div>
      </Transition>

      <!-- Expired State -->
      <Transition name="fade">
        <div
          v-if="quoteStore.currentQuote?.status === 'expired'"
          class="mt-6 text-center py-6"
        >
          <div
            class="w-12 h-12 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-3"
          >
            <svg
              class="w-6 h-6 text-amber-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p class="text-sm font-medium text-gray-900 mb-1">Quote expired</p>
          <p class="text-xs text-gray-500 mb-4">
            Market rates have changed. Please request a new quote.
          </p>
          <UiAppButton size="sm" @click="getQuote"> Get New Quote </UiAppButton>
        </div>
      </Transition>

      <!-- Error State -->
      <Transition name="fade">
        <div
          v-if="quoteStore.error"
          class="mt-4 p-4 bg-red-50 border border-red-100 rounded-xl"
        >
          <div class="flex gap-3">
            <svg
              class="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p class="text-sm font-medium text-red-800">
                {{ quoteStore.error }}
              </p>
              <p class="text-xs text-red-600 mt-1">
                Please check your input and try again.
              </p>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Get Quote Button (initial state) -->
      <div v-if="!quoteStore.currentQuote" class="mt-6">
        <UiAppButton
          class="w-full"
          size="lg"
          :loading="quoteStore.loading"
          :disabled="!canGetQuote"
          @click="getQuote"
        >
          Get Quote
        </UiAppButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuoteStore } from "~/stores/quote"
import { validateAmount } from "~/utils/validators"

const router = useRouter()
const route = useRoute()
const quoteStore = useQuoteStore()

const amount = ref((route.query.amount as string) || "")
const amountError = ref<string | null>(null)
const sourceCurrency = ref((route.query.from as string) || "USD")
const targetCurrency = ref((route.query.to as string) || "NGN")

const canGetQuote = computed(() => {
  const error = validateAmount(amount.value)
  return (
    !error &&
    sourceCurrency.value &&
    targetCurrency.value &&
    sourceCurrency.value !== targetCurrency.value
  )
})

const fieldsDisabled = computed(
  () =>
    !!quoteStore.currentQuote &&
    quoteStore.currentQuote.status !== "expired",
)

watch([sourceCurrency, targetCurrency], () => {
  amountError.value = null
  if (quoteStore.currentQuote) {
    quoteStore.reset()
  }
})

function clearAmountError() {
  amountError.value = null
}

async function getQuote() {
  amountError.value = null
  const error = validateAmount(amount.value)
  if (error) {
    amountError.value = error
    return
  }
  if (sourceCurrency.value === targetCurrency.value) {
    amountError.value = "Source and target currencies must be different"
    return
  }
  await quoteStore.createQuote(
    parseFloat(amount.value),
    sourceCurrency.value,
    targetCurrency.value,
  )
}

function swapCurrencies() {
  const temp = sourceCurrency.value
  sourceCurrency.value = targetCurrency.value
  targetCurrency.value = temp
  if (quoteStore.currentQuote) {
    quoteStore.reset()
  }
}

function resetQuote() {
  quoteStore.reset()
}

function proceedToSend() {
  quoteStore.acceptQuote()
  router.push({
    path: "/send",
    query: {
      amount: amount.value,
      from: sourceCurrency.value,
      to: targetCurrency.value,
      rate: quoteStore.currentQuote?.rate.toString(),
    },
  })
}

onUnmounted(() => {
  quoteStore.reset()
})
</script>
