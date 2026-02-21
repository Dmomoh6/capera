import { apiClient } from './api'
import type { Quote } from '~/types'

export const quoteService = {
  async createQuote(data: {
    sourceAmount: number
    sourceCurrency: string
    targetCurrency: string
  }): Promise<Quote> {
    return apiClient.post<Quote>('/quotes', {
      sourceAmount: data.sourceAmount,
      sourceCurrency: data.sourceCurrency,
      targetCurrency: data.targetCurrency,
    })
  },
}
