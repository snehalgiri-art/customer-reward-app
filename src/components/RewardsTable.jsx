import PropTypes from 'prop-types'

export function RewardsTable({ title, rows, nameKey, pointsKey }) {
  return (
    <section className="rewards-table-wrap" aria-label={title}>
      <h2 className="rewards-table-wrap__title">{title}</h2>
      <div className="table-scroll">
        <table className="rewards-table">
          <thead>
            <tr>
              <th scope="col">{nameKey === 'customerName' ? 'Customer' : 'Month'}</th>
              <th scope="col">Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={2} className="rewards-table__empty">
                  No transactions match the current filters.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.key}>
                  <td>{row[nameKey]}</td>
                  <td>{row[pointsKey]}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

RewardsTable.propTypes = {
  title: PropTypes.string.isRequired,
  rows: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      customerName: PropTypes.string,
      label: PropTypes.string,
      points: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
  nameKey: PropTypes.oneOf(['customerName', 'label']).isRequired,
  pointsKey: PropTypes.string.isRequired,
}
