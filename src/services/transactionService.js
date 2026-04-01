export const FETCH_TRANSACTIONS_DELAY_MS = 400

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * Simulated async API: waits, then fetches static JSON from public/.
 * @returns {Promise<{ transactions: object[] }>}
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
  return data
}
