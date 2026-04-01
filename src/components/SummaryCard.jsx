import PropTypes from 'prop-types'

export function SummaryCard({ totalPoints, label }) {
  return (
    <section className="summary-card" aria-labelledby="summary-heading">
      <h2 id="summary-heading">{label}</h2>
      <p className="summary-card__value">{totalPoints}</p>
    </section>
  )
}

SummaryCard.propTypes = {
  totalPoints: PropTypes.number.isRequired,
  label: PropTypes.string,
}

SummaryCard.defaultProps = {
  label: 'Total reward points (filtered)',
}
