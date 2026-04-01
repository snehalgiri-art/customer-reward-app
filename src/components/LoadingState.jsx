import PropTypes from 'prop-types'

/** Shown while `fetchTransactions` delay + network are in flight. */
export function LoadingState({ message }) {
  return (
    <div className="state state--loading" role="status" aria-live="polite">
      <p>{message}</p>
    </div>
  )
}

LoadingState.propTypes = {
  message: PropTypes.string,
}

LoadingState.defaultProps = {
  message: 'Loading transactions…',
}
