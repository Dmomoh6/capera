import transactionsData from '../../data/transactions.json'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')

  const transaction = transactionsData.find(t => t.id === id)

  if (!transaction) {
    throw createError({ statusCode: 404, message: `Transaction not found: ${id}` })
  }

  return transaction
})
