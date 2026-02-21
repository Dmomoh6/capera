import { apiClient } from './api'
import type { ExchangeRate, Currency } from '~/types'

interface RatesResponse {
  rates: ExchangeRate[]
  updatedAt: string
}

export const ratesService = {
  async getAllRates(pairs?: string[]): Promise<RatesResponse> {
    const params = pairs ? { pairs: pairs.join(',') } : undefined
    return apiClient.get<RatesResponse>('/rates', params)
  },

  async getRate(pair: string): Promise<ExchangeRate> {
    const formatted = pair.replace('/', '-')
    return apiClient.get<ExchangeRate>(`/rates/${formatted}`)
  },

  async getCurrencies(): Promise<Currency[]> {
    return apiClient.get<Currency[]>('/currencies')
  },
}
