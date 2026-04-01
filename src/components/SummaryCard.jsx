import PropTypes from 'prop-types'

/** Highlights the filtered total; layout pairs label + value for scanability. */
export function SummaryCard({ totalPoints, label }) {
  return (
    <section className="summary-card" aria-labelledby="summary-heading">
      <div className="summary-card__inner">
        <h2 id="summary-heading">{label}</h2>
        <p className="summary-card__value">{totalPoints}</p>
      </div>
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
