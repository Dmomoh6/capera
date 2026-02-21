import { defineStore } from "pinia"
import { transactionService } from "~/services/transactionService"
import type {
  Transaction,
  PaginatedResponse,
  TransactionFilters,
  Recipient,
} from "~/types"
import { DEFAULT_PAGE_SIZE } from "~/utils/constants"
import { parseApiErrorMessage } from "~/utils/errorUtils"

interface TransactionState {
  transactions: Transaction[]
  currentTransaction: Transaction | null
  pagination: {
    total: number
    page: number
    pageSize: number
    totalPages: number
  }
  filters: TransactionFilters
  loading: boolean
  submitting: boolean
  error: string | null
}

export const useTransactionStore = defineStore("transaction", {
  state: (): TransactionState => ({
    transactions: [],
    currentTransaction: null,
    pagination: {
      total: 0,
      page: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      totalPages: 0,
    },
    filters: {
      status: "all",
      currency: "",
      search: "",
      page: 1,
      pageSize: DEFAULT_PAGE_SIZE,
    },
    loading: false,
    submitting: false,
    error: null,
  }),

  getters: {
    hasTransactions: (state) => state.transactions.length > 0,
    hasMore: (state) => state.pagination.page < state.pagination.totalPages,
  },

  actions: {
    async fetchTransactions() {
      this.loading = true
      this.error = null
      try {
        const response: PaginatedResponse<Transaction> =
          await transactionService.getTransactions(this.filters)
        this.transactions = response.data
        this.pagination = {
          total: response.total,
          page: response.page,
          pageSize: response.pageSize,
          totalPages: response.totalPages,
        }
      } catch (err) {
        this.error = parseApiErrorMessage(err, "Failed to fetch transactions")
      } finally {
        this.loading = false
      }
    },

    async submitTransaction(data: {
      sourceAmount: number
      sourceCurrency: string
      targetCurrency: string
      recipient: Recipient
      paymentMethod: string
      quoteId?: string
    }) {
      this.submitting = true
      this.error = null
      try {
        const transaction = await transactionService.createTransaction({
          ...data,
          recipient: data.recipient as unknown as Record<string, unknown>,
          quoteId: data.quoteId,
        })
        this.currentTransaction = transaction
        return transaction
      } catch (err) {
        this.error = parseApiErrorMessage(err, "Failed to submit transaction")
        throw err
      } finally {
        this.submitting = false
      }
    },

    setFilters(filters: Partial<TransactionFilters>) {
      this.filters = { ...this.filters, ...filters, page: filters.page || 1 }
      this.fetchTransactions()
    },

    setPage(page: number) {
      this.filters.page = page
      this.fetchTransactions()
    },

    resetFilters() {
      this.filters = {
        status: "all",
        currency: "",
        search: "",
        page: 1,
        pageSize: DEFAULT_PAGE_SIZE,
      }
      this.fetchTransactions()
    },

    resetCurrentTransaction() {
      this.currentTransaction = null
      this.error = null
    },
  },
})
