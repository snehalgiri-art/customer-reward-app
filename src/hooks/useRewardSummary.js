import { useMemo } from 'react'
import {
  transactionPoints,
  getYearMonthFromDateString,
  formatMonthLabel,
  monthKey,
} from '../utils/rewardPoints'

export function useRewardSummary(transactions, filters) {
  const { year, month, customerId, allValue } = filters

  const filtered = useMemo(() => {
    if (year == null) return []
    return transactions.filter((tx) => {
      const ym = getYearMonthFromDateString(tx.date)
      if (!ym || ym.year !== year) return false
      if (month !== allValue && ym.monthIndex !== month) return false
      if (customerId !== allValue && tx.customerId !== customerId) return false
      return true
    })
  }, [transactions, year, month, customerId, allValue])

  const summary = useMemo(() => {
    const byCustomer = new Map()
    const byMonth = new Map()
    let total = 0

    for (const tx of filtered) {
      const pts = transactionPoints(tx)
      total += pts

      const prevC = byCustomer.get(tx.customerId) || {
        customerId: tx.customerId,
        customerName: tx.customerName || tx.customerId,
        points: 0,
      }
      prevC.points += pts
      byCustomer.set(tx.customerId, prevC)

      const ym = getYearMonthFromDateString(tx.date)
      if (ym) {
        const key = monthKey(ym.year, ym.monthIndex)
        const prevM = byMonth.get(key) || {
          key,
          year: ym.year,
          monthIndex: ym.monthIndex,
          label: formatMonthLabel(ym.monthIndex),
          points: 0,
        }
        prevM.points += pts
        byMonth.set(key, prevM)
      }
    }

    const perCustomer = [...byCustomer.values()].sort((a, b) =>
      a.customerName.localeCompare(b.customerName),
    )
    const perMonth = [...byMonth.values()].sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year
      return b.monthIndex - a.monthIndex
    })

    return { perCustomer, perMonth, total }
  }, [filtered])

  return { filteredTransactions: filtered, ...summary }
}
