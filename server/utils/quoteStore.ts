/**
 * In-memory quote store. Quotes are stored when created and looked up
 * when creating transactions to honor the locked rate.
 */

interface StoredQuote {
  id: string
  sourceAmount: number
  sourceCurrency: string
  targetAmount: number
  targetCurrency: string
  rate: number
  fee: number
  feeBreakdown: { transferFee: number; fxMarkup: number; networkFee: number; totalFee: number }
  totalCost: number
  expiresAt: string
  createdAt: string
  status: string
}

const quotes = new Map<string, StoredQuote>()

export function storeQuote(quote: StoredQuote): void {
  quotes.set(quote.id, { ...quote })
}

export function getQuote(id: string): StoredQuote | null {
  return quotes.get(id) ?? null
}

export function isQuoteExpired(quote: StoredQuote): boolean {
  return new Date(quote.expiresAt).getTime() <= Date.now()
}
