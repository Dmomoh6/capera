import { defineStore } from 'pinia'
import { ratesService } from '~/services/ratesService'
import type { ExchangeRate, Currency } from '~/types'
import { REFRESH_INTERVAL } from '~/utils/constants'
import { parseApiErrorMessage } from '~/utils/errorUtils'

interface RatesState {
  rates: ExchangeRate[]
  currencies: Currency[]
  selectedSource: string
  selectedTarget: string
  loading: boolean
  error: string | null
  lastUpdated: string | null
  refreshTimer: ReturnType<typeof setInterval> | null
}

export const useRatesStore = defineStore('rates', {
  state: (): RatesState => ({
    rates: [],
    currencies: [],
    selectedSource: 'USD',
    selectedTarget: 'NGN',
    loading: false,
    error: null,
    lastUpdated: null,
    refreshTimer: null,
  }),

  getters: {
    fiatCurrencies: (state) => state.currencies.filter(c => c.type === 'fiat'),
    stablecoinCurrencies: (state) => state.currencies.filter(c => c.type === 'stablecoin'),

    currentRate: (state) => {
      const pair = `${state.selectedSource}/${state.selectedTarget}`
      return state.rates.find(r => r.pair === pair) || null
    },

    topMovers: (state) => {
      return [...state.rates]
        .sort((a, b) => Math.abs(b.changePercent24h) - Math.abs(a.changePercent24h))
        .slice(0, 5)
    },

    popularPairs: (state) => {
      const popular = ['USD/NGN', 'USD/EUR', 'USD/GBP', 'EUR/NGN', 'USDT/NGN', 'GBP/NGN']
      return state.rates.filter(r => popular.includes(r.pair))
    },

    getRateByPair: (state) => (pair: string) => {
      return state.rates.find(r => r.pair === pair)
    },
  },

  actions: {
    async fetchRates() {
      this.loading = true
      this.error = null
      try {
        const response = await ratesService.getAllRates()
        this.rates = response.rates
        this.lastUpdated = response.updatedAt
      }
      catch (err) {
        this.error = parseApiErrorMessage(err, 'Failed to fetch exchange rates')
      }
      finally {
        this.loading = false
      }
    },

    async fetchCurrencies() {
      try {
        this.currencies = await ratesService.getCurrencies()
      }
      catch (err) {
        this.error = parseApiErrorMessage(err, 'Failed to fetch currencies')
      }
    },

    setSelectedPair(source: string, target: string) {
      this.selectedSource = source
      this.selectedTarget = target
    },

    startAutoRefresh() {
      this.stopAutoRefresh()
      this.fetchRates()
      this.refreshTimer = setInterval(() => {
        this.fetchRates()
      }, REFRESH_INTERVAL)
    },

    stopAutoRefresh() {
      if (this.refreshTimer) {
        clearInterval(this.refreshTimer)
        this.refreshTimer = null
      }
    },

    async init() {
      await Promise.all([this.fetchCurrencies(), this.fetchRates()])
    },
  },
})
