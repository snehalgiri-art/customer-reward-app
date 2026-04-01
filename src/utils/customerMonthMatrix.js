import {
  transactionPoints,
  getYearMonthFromDateString,
  formatMonthLabel,
  monthKey,
} from './rewardPoints'

/**
 * Builds a grid: each row is a customer, each column is a calendar month in `monthIndices`,
 * cells are sum of reward points for that customer in that month (whole-dollar tier rules).
 *
 * @param {object[]} transactions
 * @param {number} year — calendar year (same as filter)
 * @param {number[]} monthIndices — e.g. [3,4,5] for Apr–Jun
 * @param {string} customerFilter — customer id or `allValue`
 * @param {string} allValue
 */
export function buildCustomerMonthMatrix(
  transactions,
  year,
  monthIndices,
  customerFilter,
  allValue,
) {
  const monthSet = new Set(monthIndices)
  const txs = transactions.filter((tx) => {
    const ym = getYearMonthFromDateString(tx.date)
    if (!ym || ym.year !== year) return false
    if (!monthSet.has(ym.monthIndex)) return false
    if (customerFilter !== allValue && tx.customerId !== customerFilter) return false
    return true
  })

  const byCustomer = new Map()

  for (const tx of txs) {
    const ym = getYearMonthFromDateString(tx.date)
    if (!ym) continue
    const pts = transactionPoints(tx)
    let row = byCustomer.get(tx.customerId)
    if (!row) {
      const byMonth = {}
      for (const mi of monthIndices) {
        byMonth[mi] = 0
      }
      row = {
        customerId: tx.customerId,
        customerName: tx.customerName || tx.customerId,
        byMonth,
        rowTotal: 0,
      }
      byCustomer.set(tx.customerId, row)
    }
    row.byMonth[ym.monthIndex] += pts
  }

  for (const row of byCustomer.values()) {
    row.rowTotal = monthIndices.reduce((s, mi) => s + row.byMonth[mi], 0)
  }

  const rows = [...byCustomer.values()].sort((a, b) =>
    a.customerName.localeCompare(b.customerName),
  )

  const monthColumns = monthIndices.map((monthIndex) => ({
    monthIndex,
    label: formatMonthLabel(monthIndex),
    key: monthKey(year, monthIndex),
  }))

  const columnTotals = monthIndices.map((mi) =>
    rows.reduce((sum, r) => sum + r.byMonth[mi], 0),
  )

  const periodGrandTotal = rows.reduce((sum, r) => sum + r.rowTotal, 0)

  return {
    monthColumns,
    rows,
    columnTotals,
    periodGrandTotal,
  }
}
