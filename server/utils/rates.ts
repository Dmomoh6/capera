import ratesData from '../data/rates.json'

const baseRates: Record<string, { rate: number; change24h: number; high24h: number; low24h: number; volume24h: number }> = ratesData

export function getFluctuatedRate(pair: string): {
  rate: number
  change24h: number
  changePercent24h: number
  high24h: number
  low24h: number
  volume24h: number
} | null {
  const base = baseRates[pair]
  if (!base) return null

  const fluctuation = (Math.random() - 0.5) * 0.002
  const rate = +(base.rate * (1 + fluctuation)).toFixed(base.rate > 100 ? 2 : 4)

  const change24h = base.change24h
  const changePercent24h = +((change24h / base.rate) * 100).toFixed(2)

  return {
    rate,
    change24h,
    changePercent24h,
    high24h: base.high24h,
    low24h: base.low24h,
    volume24h: base.volume24h,
  }
}

export function getAllPairs(): string[] {
  return Object.keys(baseRates)
}

export function calculateFee(amount: number, sourceCurrency: string, targetCurrency: string): {
  transferFee: number
  fxMarkup: number
  networkFee: number
  totalFee: number
} {
  const isStablecoin = ['USDT', 'USDC', 'DAI'].includes(sourceCurrency) || ['USDT', 'USDC', 'DAI'].includes(targetCurrency)

  const transferFeeRate = isStablecoin ? 0.001 : 0.0025
  const transferFee = +(amount * transferFeeRate).toFixed(2)

  const fxMarkup = +(amount * 0.001).toFixed(2)

  const networkFee = isStablecoin ? 2.50 : 0

  const totalFee = +(transferFee + fxMarkup + networkFee).toFixed(2)

  return { transferFee, fxMarkup, networkFee, totalFee }
}
