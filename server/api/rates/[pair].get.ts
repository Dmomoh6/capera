import { getFluctuatedRate } from '../../utils/rates'

export default defineEventHandler((event) => {
  const pair = getRouterParam(event, 'pair')
  if (!pair) {
    throw createError({ statusCode: 400, message: 'Currency pair is required' })
  }

  const formattedPair = pair.replace('-', '/')
  const rateData = getFluctuatedRate(formattedPair)

  if (!rateData) {
    throw createError({ statusCode: 404, message: `Rate not found for pair: ${formattedPair}` })
  }

  const [source, target] = formattedPair.split('/')
  return {
    pair: formattedPair,
    source,
    target,
    ...rateData,
    inverseRate: +(1 / rateData.rate).toFixed(rateData.rate > 1 ? 4 : 2),
    updatedAt: new Date().toISOString(),
  }
})
