/**
 * Reward point math for a single transaction amount.
 *
 * We use whole dollars only (Math.floor) so tiers stay stable and match the
 * spec example: $120 → 50 dollars in the $51–$100 band (1 pt each) +
 * 20 dollars above $100 (2 pt each) → 50 + 40 = 90.
 *
 * Tier breakdown (floor(amount) = w):
 * - $0–$50: 0 points
 * - $51–$100: (min(w, 100) - 50) points at 1x
 * - above $100: (w - 100) points at 2x
 */

/**
 * @param {number|string} amount — transaction total (dollars)
 * @returns {number} integer reward points for this transaction
 */
export function calculatePointsForTransaction(amount) {
  const whole = Math.floor(Number(amount) || 0)
  const inMidTier = Math.max(0, Math.min(whole, 100) - 50)
  const overHundred = Math.max(0, whole - 100)
  return inMidTier * 1 + overHundred * 2
}

/** Points for one transaction object (uses `amount`). */
export function transactionPoints(transaction) {
  return calculatePointsForTransaction(transaction.amount)
}

/**
 * Calendar year + month (0–11) for filtering and grouping.
 *
 * - Plain `YYYY-MM-DD` (no time): treated as that **local** calendar date so it
 *   matches how people read “business dates” in the file.
 * - ISO datetimes with `Z` or a numeric offset (`+00:00`, `+0530`, etc.): use the
 *   **UTC** calendar date. Using local getters here shifts many `...Z` timestamps into
 *   the previous day in western timezones, so transactions disappear from the month
 *   you expect and points look “stuck at 0”.
 *
 * @param {string} dateStr
 * @returns {{ year: number, monthIndex: number } | null}
 */
export function getYearMonthFromDateString(dateStr) {
  if (dateStr == null || typeof dateStr !== 'string') return null
  const s = dateStr.trim()
  if (!s) return null

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s)
  if (dateOnly) {
    const y = Number(dateOnly[1])
    const m = Number(dateOnly[2]) - 1
    const day = Number(dateOnly[3])
    const d = new Date(y, m, day)
    if (Number.isNaN(d.getTime())) return null
    return { year: d.getFullYear(), monthIndex: d.getMonth() }
  }

  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return null

  const useUtc =
    /Z$/i.test(s) ||
    /[+-]\d{2}:\d{2}$/.test(s) ||
    /[+-]\d{4}$/.test(s)

  if (useUtc) {
    return { year: d.getUTCFullYear(), monthIndex: d.getUTCMonth() }
  }

  return { year: d.getFullYear(), monthIndex: d.getMonth() }
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Human-readable month name for dropdowns and table labels (0 = January). */
export function formatMonthLabel(monthIndex) {
  return MONTH_NAMES[monthIndex] ?? String(monthIndex)
}

/** Stable key for aggregating by calendar month: "2026-03". */
export function monthKey(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}`
}
