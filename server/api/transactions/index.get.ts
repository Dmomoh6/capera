import transactionsData from "../../data/transactions.json"

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const page = parseInt(query.page as string) || 1
  const pageSize = parseInt(query.pageSize as string) || 10
  const status = query.status as string
  const currency = query.currency as string
  const search = query.search as string

  let filtered = [...transactionsData] as any[]

  if (status && status !== "all") {
    filtered = filtered.filter((t) => t.status === status)
  }

  if (currency) {
    filtered = filtered.filter(
      (t) => t.sourceCurrency === currency || t.targetCurrency === currency,
    )
  }

  if (search) {
    const q = search.toLowerCase()
    filtered = filtered.filter(
      (t) =>
        t.reference.toLowerCase().includes(q) ||
        t.recipient.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q),
    )
  }

  filtered.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  const total = filtered.length
  const totalPages = Math.ceil(total / pageSize)
  const start = (page - 1) * pageSize
  const data = filtered.slice(start, start + pageSize)

  return {
    data,
    total,
    page,
    pageSize,
    totalPages,
  }
})
