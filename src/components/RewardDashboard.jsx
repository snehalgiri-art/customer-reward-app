import { useCallback, useMemo } from 'react'
import { useTransactions } from '../hooks/useTransactions'
import { useRewardFilters } from '../hooks/useRewardFilters'
import { useRewardSummary } from '../hooks/useRewardSummary'
import { FilterBar } from './FilterBar'
import { RewardsTable } from './RewardsTable'
import { SummaryCard } from './SummaryCard'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'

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

  const { perCustomer, perMonth, total } = useRewardSummary(
    transactions,
    filterArgs,
  )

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

  const customerRows = useMemo(
    () =>
      perCustomer.map((c) => ({
        key: c.customerId,
        customerName: c.customerName,
        points: c.points,
      })),
    [perCustomer],
  )

  const monthRows = useMemo(
    () =>
      perMonth.map((m) => ({
        key: m.key,
        label: `${m.label} ${m.year}`,
        points: m.points,
      })),
    [perMonth],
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
        <p className="dashboard__lede">
          Points are computed per transaction: 1 point per whole dollar from $51–$100,
          and 2 points per whole dollar over $100.
        </p>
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

      <SummaryCard totalPoints={total} />

      <div className="dashboard__grid">
        <RewardsTable
          title="Points per customer"
          rows={customerRows}
          nameKey="customerName"
          pointsKey="points"
        />
        <RewardsTable
          title="Points per month (selected year)"
          rows={monthRows}
          nameKey="label"
          pointsKey="points"
        />
      </div>
    </div>
  )
}
