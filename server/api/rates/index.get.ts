import { getAllPairs, getFluctuatedRate } from '../../utils/rates'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const requestedPairs = query.pairs ? (query.pairs as string).split(',') : null

  const allPairs = getAllPairs()
  const pairs = requestedPairs || allPairs

  const rates = pairs
    .map((pair) => {
      const rateData = getFluctuatedRate(pair)
      if (!rateData) return null

      const [source, target] = pair.split('/')
      return {
        pair,
        source,
        target,
        ...rateData,
        inverseRate: +(1 / rateData.rate).toFixed(rateData.rate > 1 ? 4 : 2),
        updatedAt: new Date().toISOString(),
      }
    })
    .filter(Boolean)

  return {
    rates,
    updatedAt: new Date().toISOString(),
  }
})
