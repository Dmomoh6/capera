<template>
  <div class="max-w-2xl mx-auto animate-fade-in">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Send Money</h1>
      <p class="text-sm text-gray-500 mt-1">
        Transfer funds to any recipient worldwide
      </p>
    </div>

    <!-- Step Indicator -->
    <div class="flex items-center gap-2 mb-8">
      <div v-for="(s, i) in steps" :key="i" class="flex items-center gap-2">
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300',
            step > i
              ? 'bg-brand-400 text-white'
              : step === i
                ? 'bg-brand-400 text-white ring-4 ring-brand-100'
                : 'bg-gray-100 text-gray-400',
          ]"
        >
          <svg
            v-if="step > i"
            class="w-4 h-4"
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
          <span v-else>{{ i + 1 }}</span>
        </div>
        <span
          :class="[
            'text-xs font-medium hidden sm:inline',
            step >= i ? 'text-gray-900' : 'text-gray-400',
          ]"
        >
          {{ s }}
        </span>
        <div
          v-if="i < steps.length - 1"
          :class="[
            'w-8 sm:w-12 h-0.5 rounded-full mx-1',
            step > i ? 'bg-brand-400' : 'bg-gray-200',
          ]"
        />
      </div>
    </div>

    <!-- Step 0: Amount & Currency -->
    <Transition name="slide-up" mode="out-in">
      <div v-if="step === 0" key="step-0" class="card p-6 sm:p-8 space-y-5">
        <h2 class="text-lg font-semibold text-gray-900">Transfer Details</h2>

        <div class="grid grid-cols-2 gap-4">
          <UiCurrencyPicker
            v-model="form.sourceCurrency"
            label="From"
            :exclude="[form.targetCurrency]"
          />
          <UiCurrencyPicker
            v-model="form.targetCurrency"
            label="To"
            :exclude="[form.sourceCurrency]"
          />
        </div>

        <UiAppInput
          v-model="form.amount"
          label="Amount to send"
          type="number"
          placeholder="0.00"
          min="0.01"
          step="0.01"
          :error="errors.amount"
          required
        >
          <template #prefix>
            <span class="text-xs -ml-1 font-medium text-gray-500">{{
              form.sourceCurrency
            }}</span>
          </template>
        </UiAppInput>

        <!-- Payment Method -->
        <div>
          <label class="label-base">Payment method</label>
          <div class="grid grid-cols-3 gap-3">
            <button
              v-for="method in paymentMethods"
              :key="method.value"
              type="button"
              :class="[
                'p-3 rounded-xl border-2 text-center transition-all duration-200',
                form.paymentMethod === method.value
                  ? 'border-brand-400 bg-brand-50'
                  : 'border-gray-100 hover:border-gray-200 bg-white',
              ]"
              @click="form.paymentMethod = method.value"
            >
              <span class="text-2xl block mb-1">{{ method.icon }}</span>
              <span
                :class="[
                  'text-xs font-medium',
                  form.paymentMethod === method.value
                    ? 'text-brand-600'
                    : 'text-gray-600',
                ]"
              >
                {{ method.label }}
              </span>
            </button>
          </div>
        </div>

        <UiAppButton
          class="w-full"
          size="lg"
          :disabled="!canProceedStep0"
          @click="proceedFromStep0"
        >
          Continue
        </UiAppButton>
      </div>
    </Transition>

    <!-- Step 1: Recipient Details -->
    <Transition name="slide-up" mode="out-in">
      <div v-if="step === 1" key="step-1" class="card p-6 sm:p-8 space-y-5">
        <h2 class="text-lg font-semibold text-gray-900">Recipient Details</h2>

        <!-- Recipient Type Toggle -->
        <div class="flex bg-gray-100 rounded-xl p-1">
          <button
            :class="[
              'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200',
              form.recipientType === 'bank'
                ? 'bg-white shadow-sm text-gray-900'
                : 'text-gray-500 hover:text-gray-700',
            ]"
            @click="form.recipientType = 'bank'"
          >
            Bank Transfer
          </button>
          <button
            :class="[
              'flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200',
              form.recipientType === 'wallet'
                ? 'bg-white shadow-sm text-gray-900'
                : 'text-gray-500 hover:text-gray-700',
            ]"
            @click="form.recipientType = 'wallet'"
          >
            Wallet Address
          </button>
        </div>

        <UiAppInput
          v-model="form.recipientName"
          label="Recipient name"
          placeholder="Enter full name"
          :error="errors.name"
          required
        />

        <UiAppInput
          v-model="form.recipientEmail"
          label="Email address"
          type="email"
          placeholder="recipient@email.com"
          :error="errors.email"
        />

        <template v-if="form.recipientType === 'bank'">
          <UiAppInput
            v-model="form.bankName"
            label="Bank name"
            placeholder="e.g. First Bank"
            :error="errors.bankName"
            required
          />
          <UiAppInput
            v-model="form.accountNumber"
            label="Account number"
            placeholder="Enter account number"
            :error="errors.accountNumber"
            required
          />
        </template>

        <template v-else>
          <UiAppInput
            v-model="form.walletAddress"
            label="Wallet address"
            placeholder="0x... or T..."
            :error="errors.walletAddress"
            required
          />
        </template>

        <div class="flex gap-3">
          <UiAppButton variant="secondary" class="flex-1" @click="step = 0"
            >Back</UiAppButton
          >
          <UiAppButton
            class="flex-1"
            :disabled="!canProceedStep1"
            @click="goToConfirm"
            >Continue</UiAppButton
          >
        </div>
      </div>
    </Transition>

    <!-- Step 2: Confirm -->
    <Transition name="slide-up" mode="out-in">
      <div v-if="step === 2" key="step-2" class="card p-6 sm:p-8 space-y-5">
        <h2 class="text-lg font-semibold text-gray-900">Confirm Transfer</h2>

        <div class="bg-gray-50 rounded-xl p-5 space-y-3">
          <div class="text-center pb-3 border-b border-gray-200">
            <p class="text-sm text-gray-500 mb-1">You're sending</p>
            <p class="text-3xl font-bold text-gray-900 tabular-nums">
              {{
                parseFloat(form.amount).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                })
              }}
              <span class="text-lg text-gray-500">{{
                form.sourceCurrency
              }}</span>
            </p>
          </div>

          <div class="flex items-center justify-between text-sm py-1">
            <span class="text-gray-500">Recipient</span>
            <span class="font-medium text-gray-900">{{
              form.recipientName
            }}</span>
          </div>
          <div class="flex items-center justify-between text-sm py-1">
            <span class="text-gray-500">Destination</span>
            <span class="font-medium text-gray-900">{{
              form.targetCurrency
            }}</span>
          </div>
          <div class="flex items-center justify-between text-sm py-1">
            <span class="text-gray-500">Payment method</span>
            <span class="font-medium text-gray-900 capitalize">{{
              form.paymentMethod.replace("_", " ")
            }}</span>
          </div>
          <div
            v-if="form.recipientType === 'bank'"
            class="flex items-center justify-between text-sm py-1"
          >
            <span class="text-gray-500">Bank</span>
            <span class="font-medium text-gray-900">{{ form.bankName }}</span>
          </div>
          <div class="flex items-center justify-between text-sm py-1">
            <span class="text-gray-500">{{
              form.recipientType === "bank" ? "Account" : "Wallet"
            }}</span>
            <span class="font-medium text-gray-900 font-mono text-xs">
              {{
                form.recipientType === "bank"
                  ? form.accountNumber
                  : truncateAddr(form.walletAddress)
              }}
            </span>
          </div>
        </div>

        <div
          class="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3"
        >
          <svg
            class="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p class="text-xs text-amber-800">
            Please verify all details carefully. Once submitted, this
            transaction cannot be reversed.
          </p>
        </div>

        <div class="flex gap-3">
          <UiAppButton
            variant="secondary"
            class="flex-1"
            @click="step = 1"
            :disabled="transactionStore.submitting"
          >
            Back
          </UiAppButton>
          <UiAppButton
            class="flex-1"
            :loading="transactionStore.submitting"
            @click="submitTransaction"
          >
            Confirm & Send
          </UiAppButton>
        </div>
      </div>
    </Transition>

    <!-- Step 3: Result -->
    <Transition name="slide-up" mode="out-in">
      <div v-if="step === 3" key="step-3" class="card p-6 sm:p-8 text-center">
        <!-- Success -->
        <template
          v-if="transactionStore.currentTransaction?.status !== 'failed'"
        >
          <div
            class="w-16 h-16 mx-auto rounded-full bg-brand-100 flex items-center justify-center mb-4 animate-scale-in"
          >
            <svg
              class="w-8 h-8 text-brand-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 class="text-xl font-bold text-gray-900 mb-1">
            Transaction Submitted!
          </h2>
          <p class="text-sm text-gray-500 mb-6">
            Your transfer is being processed.
          </p>

          <div class="bg-gray-50 rounded-xl p-4 space-y-2 text-left mb-6">
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Reference</span>
              <span class="font-mono text-xs font-medium text-gray-900">{{
                transactionStore.currentTransaction?.reference
              }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Amount</span>
              <span class="font-semibold text-gray-900 tabular-nums">
                {{
                  transactionStore.currentTransaction?.targetAmount.toLocaleString(
                    "en-US",
                    { minimumFractionDigits: 2 },
                  )
                }}
                {{ transactionStore.currentTransaction?.targetCurrency }}
              </span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-500">Status</span>
              <UiAppBadge color="blue" dot>Processing</UiAppBadge>
            </div>
          </div>
        </template>

        <!-- Failure -->
        <template v-else>
          <div
            class="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-4 animate-scale-in"
          >
            <svg
              class="w-8 h-8 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h2 class="text-xl font-bold text-gray-900 mb-1">
            Transaction Failed
          </h2>
          <p class="text-sm text-gray-500 mb-6">
            {{
              transactionStore.currentTransaction.failureReason ||
              "An unexpected error occurred."
            }}
          </p>
        </template>

        <div class="flex gap-3">
          <NuxtLink to="/history" class="flex-1">
            <UiAppButton variant="secondary" class="w-full"
              >View History</UiAppButton
            >
          </NuxtLink>
          <UiAppButton class="flex-1" @click="startNew"
            >Send Another</UiAppButton
          >
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useTransactionStore } from "~/stores/transaction"
import { useNotificationStore } from "~/stores/notification"
import { useQuoteStore } from "~/stores/quote"
import {
  validateRecipientForm,
  validateAmount,
} from "~/utils/validators"
import { truncateAddress } from "~/utils/formatters"

const route = useRoute()
const transactionStore = useTransactionStore()
const notificationStore = useNotificationStore()
const quoteStore = useQuoteStore()

const step = ref(0)
const steps = ["Transfer", "Recipient", "Confirm", "Result"]

const form = reactive({
  amount: (route.query.amount as string) || "",
  sourceCurrency: (route.query.from as string) || "USD",
  targetCurrency: (route.query.to as string) || "NGN",
  paymentMethod: "bank_transfer",
  recipientType: "bank" as "bank" | "wallet",
  recipientName: "",
  recipientEmail: "",
  bankName: "",
  accountNumber: "",
  walletAddress: "",
})

const errors = reactive<Record<string, string>>({})

const paymentMethods = [
  { value: "bank_transfer", label: "Bank", icon: "🏦" },
  { value: "stablecoin", label: "Crypto", icon: "₿" },
  { value: "card", label: "Card", icon: "💳" },
]

const canProceedStep0 = computed(() => {
  const amountError = validateAmount(form.amount)
  return (
    !amountError &&
    form.sourceCurrency &&
    form.targetCurrency &&
    form.sourceCurrency !== form.targetCurrency
  )
})

const canProceedStep1 = computed(() => {
  if (!form.recipientName.trim()) return false
  if (form.recipientType === "bank") {
    return !!form.bankName.trim() && !!form.accountNumber.trim()
  }
  return !!form.walletAddress.trim()
})

function proceedFromStep0() {
  const amountError = validateAmount(form.amount)
  if (amountError) {
    errors.amount = amountError
    return
  }
  if (form.sourceCurrency === form.targetCurrency) {
    errors.amount = "Source and target currencies must be different"
    return
  }
  delete errors.amount
  step.value = 1
}

watch(
  () => form.amount,
  () => {
    if (errors.amount) delete errors.amount
  },
)
watch(
  () => [form.sourceCurrency, form.targetCurrency],
  () => {
    if (errors.amount) delete errors.amount
  },
)
watch(
  () => [
    form.recipientName,
    form.recipientEmail,
    form.bankName,
    form.accountNumber,
    form.walletAddress,
  ],
  () => {
    Object.keys(errors).forEach((k) => {
      if (
        [
          "name",
          "email",
          "bankName",
          "accountNumber",
          "walletAddress",
        ].includes(k)
      ) {
        delete errors[k]
      }
    })
  },
)

function goToConfirm() {
  const result = validateRecipientForm({
    name: form.recipientName,
    type: form.recipientType,
    email: form.recipientEmail,
    bankName: form.bankName,
    accountNumber: form.accountNumber,
    walletAddress: form.walletAddress,
  })

  Object.keys(errors).forEach((k) => delete errors[k])
  if (!result.valid) {
    Object.assign(errors, result.errors)
    return
  }

  step.value = 2
}

async function submitTransaction() {
  const amountError = validateAmount(form.amount)
  if (amountError) {
    errors.amount = amountError
    step.value = 0
    return
  }

  try {
    const recipient = {
      name: form.recipientName,
      email: form.recipientEmail || undefined,
      type: form.recipientType,
      ...(form.recipientType === "bank"
        ? { bankName: form.bankName, accountNumber: form.accountNumber }
        : { walletAddress: form.walletAddress }),
    }

    const acceptedQuote = quoteStore.currentQuote?.status === "accepted" ? quoteStore.currentQuote : null
    const formMatchesQuote =
      acceptedQuote &&
      parseFloat(form.amount) === acceptedQuote.sourceAmount &&
      form.sourceCurrency === acceptedQuote.sourceCurrency &&
      form.targetCurrency === acceptedQuote.targetCurrency

    await transactionStore.submitTransaction({
      sourceAmount: parseFloat(form.amount),
      sourceCurrency: form.sourceCurrency,
      targetCurrency: form.targetCurrency,
      recipient,
      paymentMethod: form.paymentMethod,
      quoteId: formMatchesQuote ? acceptedQuote!.id : undefined,
    })

    step.value = 3

    if (transactionStore.currentTransaction?.status !== "failed") {
      notificationStore.success(
        "Transaction submitted",
        "Your transfer is being processed.",
      )
    } else {
      notificationStore.error(
        "Transaction failed",
        transactionStore.currentTransaction.failureReason || "",
      )
    }
  } catch {
    notificationStore.error(
      "Failed to submit",
      transactionStore.error || "Please try again.",
    )
  }
}

function truncateAddr(addr: string) {
  return truncateAddress(addr)
}

function startNew() {
  step.value = 0
  form.recipientName = ""
  form.recipientEmail = ""
  form.bankName = ""
  form.accountNumber = ""
  form.walletAddress = ""
  transactionStore.resetCurrentTransaction()
  quoteStore.reset()
}
</script>
