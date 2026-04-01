/**
 * Reward rules (whole dollars):
 * - 1 point per dollar from $50.01–$100 (i.e. min(floor(A),100) - 50, floored at 0)
 * - 2 points per whole dollar over $100
 */
export function calculatePointsForTransaction(amount) {
  const whole = Math.floor(Number(amount) || 0)
  const inMidTier = Math.max(0, Math.min(whole, 100) - 50)
  const overHundred = Math.max(0, whole - 100)
  return inMidTier * 1 + overHundred * 2
}

export function transactionPoints(transaction) {
  return calculatePointsForTransaction(transaction.amount)
}

/** @returns {{ year: number, monthIndex: number } | null} */
export function getYearMonthFromDateString(dateStr) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return null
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

export function formatMonthLabel(monthIndex) {
  return MONTH_NAMES[monthIndex] ?? String(monthIndex)
}

export function monthKey(year, monthIndex) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}`
}
