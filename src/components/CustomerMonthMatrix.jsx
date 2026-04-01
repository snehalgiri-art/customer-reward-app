import PropTypes from 'prop-types'

/**
 * One row per customer (respecting the customer filter): three month columns +
 * total equal to their sum. No extra aggregates — matches the retailer statement.
 */
export function CustomerMonthMatrix({
  year,
  anchorMonthLabel,
  monthColumns,
  rows,
}) {
  return (
    <section
      className="customer-matrix"
      aria-label="Reward points for the latest three calendar months"
    >
      <h2 className="rewards-table-wrap__title">
        Reward points summary for {year}
      </h2>
      
      <div className="table-scroll">
        <table className="rewards-table customer-matrix__table">
          <thead>
            <tr>
              <th scope="col">Customer</th>
              {monthColumns.map((col) => (
                <th key={col.key} scope="col" className="customer-matrix__th-num">
                  {col.label} {year}
                </th>
              ))}
              <th scope="col" className="customer-matrix__th-num customer-matrix__th-total">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={monthColumns.length + 2}
                  className="rewards-table__empty"
                >
                  No purchases in this three-month window for your filters.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.customerId}>
                  <td>{row.customerName}</td>
                  {monthColumns.map((col) => (
                    <td key={col.key} className="customer-matrix__td-num">
                      {row.byMonth[col.monthIndex]}
                    </td>
                  ))}
                  <td className="customer-matrix__td-num customer-matrix__td-total">
                    {row.rowTotal}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const monthColShape = PropTypes.shape({
  monthIndex: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
  key: PropTypes.string.isRequired,
})

const rowShape = PropTypes.shape({
  customerId: PropTypes.string.isRequired,
  customerName: PropTypes.string.isRequired,
  byMonth: PropTypes.objectOf(PropTypes.number).isRequired,
  rowTotal: PropTypes.number.isRequired,
})

CustomerMonthMatrix.propTypes = {
  year: PropTypes.number.isRequired,
  anchorMonthLabel: PropTypes.string.isRequired,
  monthColumns: PropTypes.arrayOf(monthColShape).isRequired,
  rows: PropTypes.arrayOf(rowShape).isRequired,
}
