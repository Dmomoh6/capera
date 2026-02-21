import { defineStore } from 'pinia'
import { quoteService } from '~/services/quoteService'
import type { Quote } from '~/types'
import { parseApiErrorMessage } from '~/utils/errorUtils'

interface QuoteState {
  currentQuote: Quote | null
  loading: boolean
  error: string | null
  expiryTimer: ReturnType<typeof setInterval> | null
  secondsRemaining: number
}

export const useQuoteStore = defineStore('quote', {
  state: (): QuoteState => ({
    currentQuote: null,
    loading: false,
    error: null,
    expiryTimer: null,
    secondsRemaining: 0,
  }),

  getters: {
    isExpired: (state) => {
      if (!state.currentQuote) return true
      return state.secondsRemaining <= 0
    },

    expiryPercent: (state) => {
      if (!state.currentQuote) return 0
      return Math.max(0, (state.secondsRemaining / 120) * 100)
    },
  },

  actions: {
    async createQuote(sourceAmount: number, sourceCurrency: string, targetCurrency: string) {
      this.loading = true
      this.error = null
      this.clearExpiry()

      try {
        const quote = await quoteService.createQuote({
          sourceAmount,
          sourceCurrency,
          targetCurrency,
        })

        this.currentQuote = quote
        this.startExpiryCountdown()
        return quote
      }
      catch (err) {
        this.error = parseApiErrorMessage(err, 'Failed to create quote')
        throw err
      }
      finally {
        this.loading = false
      }
    },

    startExpiryCountdown() {
      if (!this.currentQuote) return

      const expiresAt = new Date(this.currentQuote.expiresAt).getTime()
      this.secondsRemaining = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000))

      this.expiryTimer = setInterval(() => {
        this.secondsRemaining = Math.max(0, this.secondsRemaining - 1)
        if (this.secondsRemaining <= 0) {
          this.clearExpiry()
          if (this.currentQuote) {
            this.currentQuote.status = 'expired'
          }
        }
      }, 1000)
    },

    clearExpiry() {
      if (this.expiryTimer) {
        clearInterval(this.expiryTimer)
        this.expiryTimer = null
      }
    },

    acceptQuote() {
      if (this.currentQuote && !this.isExpired) {
        this.currentQuote.status = 'accepted'
        this.clearExpiry()
      }
    },

    reset() {
      this.currentQuote = null
      this.error = null
      this.loading = false
      this.secondsRemaining = 0
      this.clearExpiry()
    },
  },
})
