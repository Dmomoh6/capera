export interface Currency {
  code: string
  name: string
  symbol: string
  type: 'fiat' | 'stablecoin'
  flag?: string
  network?: string
  decimals: number
  country?: string
}

export interface ExchangeRate {
  pair: string
  source: string
  target: string
  rate: number
  inverseRate: number
  change24h: number
  changePercent24h: number
  high24h: number
  low24h: number
  volume24h: number
  updatedAt: string
}

export interface Quote {
  id: string
  sourceAmount: number
  sourceCurrency: string
  targetAmount: number
  targetCurrency: string
  rate: number
  fee: number
  feeBreakdown: FeeBreakdown
  totalCost: number
  expiresAt: string
  createdAt: string
  status: 'active' | 'expired' | 'accepted' | 'rejected'
}

export interface FeeBreakdown {
  transferFee: number
  fxMarkup: number
  networkFee: number
  totalFee: number
}

export interface Recipient {
  name: string
  email?: string
  bankName?: string
  accountNumber?: string
  routingNumber?: string
  walletAddress?: string
  country?: string
  type: 'bank' | 'wallet'
}

export interface Transaction {
  id: string
  quoteId?: string
  sourceAmount: number
  sourceCurrency: string
  targetAmount: number
  targetCurrency: string
  rate: number
  fee: number
  recipient: Recipient
  status: TransactionStatus
  paymentMethod: 'bank_transfer' | 'stablecoin' | 'card'
  reference: string
  createdAt: string
  updatedAt: string
  completedAt?: string
  failureReason?: string
}

export type TransactionStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled'

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface TransactionFilters {
  status?: TransactionStatus | 'all'
  currency?: string
  search?: string
  dateFrom?: string
  dateTo?: string
  page: number
  pageSize: number
}

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
}

export interface MarketSummary {
  totalPairs: number
  topMovers: ExchangeRate[]
  stablecoinRates: ExchangeRate[]
  lastUpdated: string
}
