import PropTypes from 'prop-types'
import { formatMonthLabel } from '../utils/rewardPoints'

/**
 * Controlled filters. Month options: full Jan–Dec for past years; current year only
 * through the last completed calendar month. Values are 0–11 or "all".
 */
export function FilterBar({
  year,
  yearOptions,
  onYearChange,
  month,
  monthOptions,
  allMonthLabel,
  onMonthChange,
  customerId,
  customerOptions,
  allCustomerLabel,
  onCustomerChange,
  allValue,
}) {
  return (
    <div className="filter-bar">
      <label className="filter-bar__field">
        <span className="filter-bar__label">Year</span>
        <select
          className="filter-bar__select"
          value={year ?? ''}
          onChange={(e) => onYearChange(Number(e.target.value))}
          disabled={yearOptions.length === 0}
        >
          {yearOptions.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-bar__field">
        <span className="filter-bar__label">Month</span>
        <select
          className="filter-bar__select"
          value={month === allValue ? allValue : String(month)}
          onChange={(e) => {
            const v = e.target.value
            if (v === allValue) onMonthChange(allValue)
            else onMonthChange(Number(v))
          }}
        >
          <option value={allValue}>{allMonthLabel}</option>
          {monthOptions.map((m) => (
            <option key={m} value={String(m)}>
              {formatMonthLabel(m)}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-bar__field">
        <span className="filter-bar__label">Customer</span>
        <select
          className="filter-bar__select"
          value={customerId}
          onChange={(e) => onCustomerChange(e.target.value)}
        >
          <option value={allValue}>{allCustomerLabel}</option>
          {customerOptions.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

const customerOptionShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
})

FilterBar.propTypes = {
  year: PropTypes.number,
  yearOptions: PropTypes.arrayOf(PropTypes.number).isRequired,
  onYearChange: PropTypes.func.isRequired,
  month: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  monthOptions: PropTypes.arrayOf(PropTypes.number).isRequired,
  allMonthLabel: PropTypes.string,
  onMonthChange: PropTypes.func.isRequired,
  customerId: PropTypes.string.isRequired,
  customerOptions: PropTypes.arrayOf(customerOptionShape).isRequired,
  allCustomerLabel: PropTypes.string,
  onCustomerChange: PropTypes.func.isRequired,
  allValue: PropTypes.string.isRequired,
}

FilterBar.defaultProps = {
  allMonthLabel: 'All months',
  allCustomerLabel: 'All customers',
}
