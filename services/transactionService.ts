import { apiClient } from './api'
import type { Transaction, PaginatedResponse, TransactionFilters } from '~/types'

export const transactionService = {
  async getTransactions(filters: TransactionFilters): Promise<PaginatedResponse<Transaction>> {
    return apiClient.get<PaginatedResponse<Transaction>>('/transactions', {
      page: filters.page,
      pageSize: filters.pageSize,
      status: filters.status !== 'all' ? filters.status : undefined,
      currency: filters.currency || undefined,
      search: filters.search || undefined,
    })
  },

  async getTransaction(id: string): Promise<Transaction> {
    return apiClient.get<Transaction>(`/transactions/${id}`)
  },

  async createTransaction(data: {
    sourceAmount: number
    sourceCurrency: string
    targetCurrency: string
    recipient: Record<string, unknown>
    paymentMethod: string
    quoteId?: string
  }): Promise<Transaction> {
    const body: Record<string, unknown> = {
      sourceAmount: data.sourceAmount,
      sourceCurrency: data.sourceCurrency,
      targetCurrency: data.targetCurrency,
      recipient: data.recipient,
      paymentMethod: data.paymentMethod,
    }
    if (data.quoteId) {
      body.quoteId = data.quoteId
    }
    return apiClient.post<Transaction>('/transactions', body)
  },
}
