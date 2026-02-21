import { getFluctuatedRate, calculateFee } from "../../utils/rates"
import { generateId, generateReference } from "../../utils/helpers"
import { getQuote, isQuoteExpired } from "../../utils/quoteStore"

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const {
    sourceAmount,
    sourceCurrency,
    targetCurrency,
    recipient,
    paymentMethod,
    quoteId,
  } = body

  if (!sourceAmount || !sourceCurrency || !targetCurrency || !recipient) {
    throw createError({ statusCode: 400, message: "Missing required fields" })
  }

  if (!recipient.name || !recipient.type) {
    throw createError({
      statusCode: 400,
      message: "Recipient name and type are required",
    })
  }

  const amount = Number(sourceAmount)
  if (isNaN(amount) || amount <= 0 || !Number.isFinite(amount)) {
    throw createError({
      statusCode: 400,
      message: "Amount must be a valid positive number",
    })
  }

  if (
    recipient.type === "bank" &&
    (!recipient.bankName || !recipient.accountNumber)
  ) {
    throw createError({
      statusCode: 400,
      message: "Bank name and account number are required for bank transfers",
    })
  }

  if (recipient.type === "wallet" && !recipient.walletAddress) {
    throw createError({
      statusCode: 400,
      message: "Wallet address is required for wallet transfers",
    })
  }

  let rate: number
  let fee: number
  let targetAmount: number

  if (quoteId) {
    const quote = getQuote(quoteId)
    if (!quote) {
      throw createError({
        statusCode: 400,
        message: "Invalid or expired quote. Please request a new quote.",
      })
    }
    if (isQuoteExpired(quote)) {
      throw createError({
        statusCode: 400,
        message: "Quote has expired. Please request a new quote.",
      })
    }
    if (
      quote.sourceAmount !== amount ||
      quote.sourceCurrency !== sourceCurrency ||
      quote.targetCurrency !== targetCurrency
    ) {
      throw createError({
        statusCode: 400,
        message: "Transaction details do not match the quoted rate.",
      })
    }
    rate = quote.rate
    fee = quote.fee
    targetAmount = quote.targetAmount
  } else {
    const pair = `${sourceCurrency}/${targetCurrency}`
    const rateData = getFluctuatedRate(pair)

    if (!rateData) {
      throw createError({
        statusCode: 400,
        message: `Unsupported currency pair: ${pair}`,
      })
    }

    const feeData = calculateFee(amount, sourceCurrency, targetCurrency)
    const effectiveAmount = amount - feeData.totalFee
    rate = rateData.rate
    fee = feeData.totalFee
    targetAmount = +(effectiveAmount * rateData.rate).toFixed(2)
  }

  await new Promise((resolve) => setTimeout(resolve, 1500))

  const shouldFail = Math.random() < 0.05

  const now = new Date()
  const transaction = {
    id: generateId("txn"),
    quoteId: quoteId || undefined,
    sourceAmount: amount,
    sourceCurrency,
    targetAmount,
    targetCurrency,
    rate,
    fee,
    recipient,
    status: shouldFail ? "failed" : "processing",
    paymentMethod: paymentMethod || "bank_transfer",
    reference: generateReference(),
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    ...(shouldFail
      ? {
          failureReason:
            "Transaction could not be processed. Please try again.",
        }
      : {}),
  }

  return transaction
})
