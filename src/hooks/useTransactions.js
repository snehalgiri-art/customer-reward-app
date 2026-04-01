import { useState, useEffect, useCallback } from 'react'
import { fetchTransactions } from '../services/transactionService'

/**
 * Loads all transactions once on mount (and exposes `refetch` for retries).
 * Keeps loading / error in sync with the async service call.
 */
export function useTransactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTransactions()
      setTransactions(data.transactions)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load transactions')
      setTransactions([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { transactions, loading, error, refetch: load }
}
