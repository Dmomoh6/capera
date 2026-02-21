<template>
  <div class="space-y-6 animate-fade-in">
    <!-- Hero Section -->
    <div
      class="relative flex items-center min-h-[250px] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400 p-6 sm:p-8 text-white"
    >
      <div
        class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IGZpbGw9InVybCgjZykiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIi8+PC9zdmc+')] opacity-50"
      />
      <div class="relative z-10">
        <p class="text-brand-100 text-sm font-medium mb-1">Welcome back</p>
        <h1 class="text-2xl sm:text-3xl font-bold mb-2">FX Dashboard</h1>
        <p class="text-brand-100 text-sm sm:text-base max-w-lg">
          Monitor live exchange rates, convert currencies, and send money
          globally with competitive rates.
        </p>
      </div>
    </div>

    <!-- Stats Row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <DashboardStatsCard
        label="Total Sent"
        value="$45,750"
        bg-color="bg-brand-50"
        :change="12.5"
      >
        <template #icon>
          <svg
            class="w-5 h-5 text-brand-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </template>
      </DashboardStatsCard>

      <DashboardStatsCard
        label="Transactions"
        value="24"
        bg-color="bg-blue-50"
        :change="8.3"
      >
        <template #icon>
          <svg
            class="w-5 h-5 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </template>
      </DashboardStatsCard>

      <DashboardStatsCard
        label="Avg. Rate Saved"
        value="0.32%"
        bg-color="bg-emerald-50"
        :change="2.1"
      >
        <template #icon>
          <svg
            class="w-5 h-5 text-emerald-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
        </template>
      </DashboardStatsCard>

      <DashboardStatsCard label="Corridors" value="12" bg-color="bg-purple-50">
        <template #icon>
          <svg
            class="w-5 h-5 text-purple-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"
            />
          </svg>
        </template>
      </DashboardStatsCard>
    </div>

    <!-- Main Grid -->
    <div class="grid lg:grid-cols-3 gap-6">
      <!-- Rates Section -->
      <div class="lg:col-span-2 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">
            Live Exchange Rates
          </h2>
          <div class="flex items-center gap-2">
            <button
              v-for="tab in rateTabs"
              :key="tab.key"
              :class="[
                'px-3 py-1.5 text-xs font-medium rounded-lg transition-colors',
                activeTab === tab.key
                  ? 'bg-brand-50 text-brand-600'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100',
              ]"
              @click="activeTab = tab.key"
            >
              {{ tab.label }}
            </button>
          </div>
        </div>

        <div
          v-if="ratesStore.loading"
          class="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div
            v-for="i in (displayedRates.length || 6)"
            :key="`skeleton-${i}`"
            class="card p-5"
          >
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full skeleton" />
                <div class="h-5 w-20 skeleton" />
              </div>
              <div class="h-8 w-32 skeleton" />
              <div class="h-3 w-full skeleton" />
            </div>
          </div>
        </div>

        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <TransitionGroup name="list">
            <DashboardRateCard
              v-for="rate in displayedRates"
              :key="rate.pair"
              :rate="rate"
              @select="navigateToConvert"
            />
          </TransitionGroup>
        </div>

        <div
          v-if="ratesStore.lastUpdated"
          class="flex items-center justify-between"
        >
          <p class="text-xs text-gray-400">
            Last updated: {{ formatTimeAgo(ratesStore.lastUpdated) }}
          </p>
          <button
            class="text-xs text-brand-500 hover:text-brand-600 font-medium transition-colors"
            :disabled="ratesStore.loading"
            @click="ratesStore.fetchRates()"
          >
            {{ ratesStore.loading ? "Refreshing..." : "Refresh" }}
          </button>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <DashboardQuickConvert />
        <DashboardRecentTransactions />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRatesStore } from "~/stores/rates"
import { formatTimeAgo } from "~/utils/formatters"

const router = useRouter()
const ratesStore = useRatesStore()

const activeTab = ref<"popular" | "fiat" | "stablecoin">("popular")

const rateTabs = [
  { key: "popular" as const, label: "Popular" },
  { key: "fiat" as const, label: "Fiat" },
  { key: "stablecoin" as const, label: "Stablecoin" },
]

const displayedRates = computed(() => {
  if (activeTab.value === "popular") {
    return ratesStore.popularPairs
  }
  if (activeTab.value === "stablecoin") {
    return ratesStore.rates.filter(
      (r) =>
        ["USDT", "USDC", "DAI"].includes(r.source) ||
        ["USDT", "USDC", "DAI"].includes(r.target),
    )
  }
  return ratesStore.rates.filter(
    (r) =>
      !["USDT", "USDC", "DAI"].includes(r.source) &&
      !["USDT", "USDC", "DAI"].includes(r.target),
  )
})

function navigateToConvert(pair: string) {
  const [source, target] = pair.split("/")
  router.push({ path: "/convert", query: { from: source, to: target } })
}
</script>
