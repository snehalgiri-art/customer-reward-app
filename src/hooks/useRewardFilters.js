import { useState, useMemo, useCallback } from 'react'
import { getYearMonthFromDateString } from '../utils/rewardPoints'
import { getSelectableMonthIndicesForYear } from '../utils/monthOptions'

/** Sentinel: “no single month” — show all months in the selected year. */
const ALL = 'all'

/** Distinct years present in data, newest first (for the year dropdown). */
function uniqueSortedYears(transactions) {
  const years = new Set()
  for (const tx of transactions) {
    const ym = getYearMonthFromDateString(tx.date)
    if (ym) years.add(ym.year)
  }
  return [...years].sort((a, b) => b - a)
}

/** One entry per customerId, sorted by display name. */
function uniqueCustomers(transactions) {
  const map = new Map()
  for (const tx of transactions) {
    if (!map.has(tx.customerId)) {
      map.set(tx.customerId, {
        id: tx.customerId,
        name: tx.customerName || tx.customerId,
      })
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Filter state + option lists derived from the transaction list.
 *
 * Month dropdown:
 * - Completed past years → all 12 months (so users can pick any month).
 * - Current year → Jan through last completed month only (e.g. 2026 through March
 *   while “today” is in April 2026).
 */
export function useRewardFilters(transactions) {
  const yearOptions = useMemo(
    () => uniqueSortedYears(transactions),
    [transactions],
  )

  const [yearSelection, setYearSelection] = useState(null)
  const [monthSelection, setMonthSelection] = useState(ALL)
  const [customerId, setCustomerId] = useState(ALL)

  const year = useMemo(() => {
    if (yearOptions.length === 0) return null
    if (yearSelection != null && yearOptions.includes(yearSelection)) {
      return yearSelection
    }
    return yearOptions[0]
  }, [yearOptions, yearSelection])

  const monthOptions = useMemo(() => {
    if (year == null) return []
    return getSelectableMonthIndicesForYear(year)
  }, [year])

  const month = useMemo(() => {
    if (monthSelection === ALL) return ALL
    if (monthOptions.includes(monthSelection)) return monthSelection
    return ALL
  }, [monthSelection, monthOptions])

  const customerOptions = useMemo(
    () => uniqueCustomers(transactions),
    [transactions],
  )

  const setYearAndResetMonth = useCallback((nextYear) => {
    setYearSelection(nextYear)
    setMonthSelection(ALL)
  }, [])

  return {
    year,
    setYear: setYearAndResetMonth,
    month,
    setMonth: setMonthSelection,
    customerId,
    setCustomerId,
    yearOptions,
    monthOptions,
    customerOptions,
    allValue: ALL,
  }
}
