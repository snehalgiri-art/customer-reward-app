import { useMemo } from 'react'
import { getThreeMonthWindowIndices } from '../utils/monthOptions'
import { buildCustomerMonthMatrix } from '../utils/customerMonthMatrix'

/**
 * Three-month reward window ending at the selected month (same calendar year).
 * Row “Total” is always the sum of the three month columns for that customer.
 *
 * @param {object[]} transactions
 * @param {object} filters — { year, month, customerId, allValue }
 * @returns {{ customerMonthMatrix: object | null }}
 */
export function useRewardSummary(transactions, filters) {
  const { year, month, customerId, allValue } = filters

  return useMemo(() => {
    if (year == null || month === allValue) {
      return { customerMonthMatrix: null }
    }

    const indices = getThreeMonthWindowIndices(month)
    const customerMonthMatrix = buildCustomerMonthMatrix(
      transactions,
      year,
      indices,
      customerId,
      allValue,
    )

    return { customerMonthMatrix }
  }, [transactions, year, month, customerId, allValue])
}
