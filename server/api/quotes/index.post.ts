import { getFluctuatedRate, calculateFee } from '../../utils/rates'
import { generateId } from '../../utils/helpers'
import { storeQuote } from '../../utils/quoteStore'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const { sourceAmount, sourceCurrency, targetCurrency } = body

  if (!sourceAmount || !sourceCurrency || !targetCurrency) {
    throw createError({ statusCode: 400, message: 'sourceAmount, sourceCurrency, and targetCurrency are required' })
  }

  const amount = Number(sourceAmount)
  if (isNaN(amount) || amount <= 0 || !Number.isFinite(amount)) {
    throw createError({ statusCode: 400, message: 'Amount must be a valid positive number' })
  }

  const pair = `${sourceCurrency}/${targetCurrency}`
  const rateData = getFluctuatedRate(pair)

  if (!rateData) {
    throw createError({ statusCode: 400, message: `Unsupported currency pair: ${pair}` })
  }

  const fee = calculateFee(amount, sourceCurrency, targetCurrency)
  const effectiveAmount = amount - fee.totalFee
  const targetAmount = +(effectiveAmount * rateData.rate).toFixed(2)

  const now = new Date()
  const expiresAt = new Date(now.getTime() + 120 * 1000)

  const quote = {
    id: generateId('qt'),
    sourceAmount: amount,
    sourceCurrency,
    targetAmount,
    targetCurrency,
    rate: rateData.rate,
    fee: fee.totalFee,
    feeBreakdown: fee,
    totalCost: amount,
    expiresAt: expiresAt.toISOString(),
    createdAt: now.toISOString(),
    status: 'active',
  }

  storeQuote(quote)

  return quote
})
