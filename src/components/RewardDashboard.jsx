import { useCallback, useMemo } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { useRewardFilters } from '../hooks/useRewardFilters'
import { useRewardSummary } from '../hooks/useRewardSummary'
import { FilterBar } from './FilterBar'
import { SummaryCard } from './SummaryCard'
import { CustomerMonthMatrix } from './CustomerMonthMatrix'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'
import { formatMonthLabel } from '../utils/rewardPoints'

/**
 * Filters → one table: customer name(s), three month columns, total = sum of those months.
 */
export function RewardDashboard() {
  const { transactions, loading, error, refetch } = useTransactions()
  const {
    year,
    setYear,
    month,
    setMonth,
    customerId,
    setCustomerId,
    yearOptions,
    monthOptions,
    customerOptions,
    allValue,
  } = useRewardFilters(transactions)

  const filterArgs = useMemo(
    () => ({
      year,
      month,
      customerId,
      allValue,
    }),
    [year, month, customerId, allValue],
  )

  const { customerMonthMatrix } = useRewardSummary(transactions, filterArgs)

  const anchorMonthLabel =
    month !== allValue && typeof month === 'number'
      ? formatMonthLabel(month)
      : ''

  const onYearChange = useCallback(
    (y) => {
      setYear(y)
    },
    [setYear],
  )

  const onMonthChange = useCallback(
    (m) => {
      setMonth(m)
    },
    [setMonth],
  )

  const onCustomerChange = useCallback(
    (id) => {
      setCustomerId(id)
    },
    [setCustomerId],
  )

  if (loading) {
    return <LoadingState />
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />
  }

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <h1>Customer reward points</h1>
        
      </header>

      <FilterBar
        year={year}
        yearOptions={yearOptions}
        onYearChange={onYearChange}
        month={month}
        monthOptions={monthOptions}
        onMonthChange={onMonthChange}
        customerId={customerId}
        customerOptions={customerOptions}
        onCustomerChange={onCustomerChange}
        allValue={allValue}
      />

      {customerMonthMatrix && year != null ? (
        <>
          <CustomerMonthMatrix
            year={year}
            anchorMonthLabel={anchorMonthLabel}
            monthColumns={customerMonthMatrix.monthColumns}
            rows={customerMonthMatrix.rows}
          />
          <SummaryCard
            totalPoints={customerMonthMatrix.periodGrandTotal}
            label="Total Points"
          />
        </>
      ) : (
        <p className="dashboard__hint">
          Select a <strong>month</strong> (not &quot;All months&quot;) to load the latest
          three calendar months for the chosen year and customer filter.
        </p>
      )}
    </div>
  )
}
