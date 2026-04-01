/** Artificial latency (ms) so loading states resemble a real network call. */
export const FETCH_TRANSACTIONS_DELAY_MS = 400

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

const DEFAULT_CUSTOMER_NAMES = {
  R001: 'Retail customer R001',
  R002: 'Retail customer R002',
  R003: 'Retail customer R003',
}

/**
 * API rows may use `transactionId` instead of `id`, or omit `customerName`.
 * We normalize so hooks always see a consistent shape.
 */
function normalizeTransactions(list) {
  return list.map((t) => ({
    id: t.id ?? t.transactionId ?? `${t.customerId}-${t.date}`,
    customerId: t.customerId,
    customerName:
      t.customerName ?? DEFAULT_CUSTOMER_NAMES[t.customerId] ?? String(t.customerId),
    date: t.date,
    amount: typeof t.amount === 'number' ? t.amount : Number(t.amount),
  }))
}

/**
 * Simulated API: wait, then GET static JSON from `public/data/transactions.json`.
 *
 * @returns {Promise<{ transactions: object[] }>}
 * @throws if HTTP fails or payload shape is wrong
 */
export async function fetchTransactions() {
  await delay(FETCH_TRANSACTIONS_DELAY_MS)
  const res = await fetch('/data/transactions.json')
  if (!res.ok) {
    throw new Error(`Failed to load transactions: ${res.status}`)
  }
  const data = await res.json()
  if (!data || !Array.isArray(data.transactions)) {
    throw new Error('Invalid transactions payload')
  }
  return { transactions: normalizeTransactions(data.transactions) }
}
