/**
 * Month dropdown and “rolling window” helpers.
 *
 * Dropdown rules:
 * - Past years: Jan–Dec always (year is complete).
 * - Current calendar year: through the last *completed* month only
 *   (e.g. in April 2026, March is the latest completed → Jan–Mar).
 */

/**
 * Highest month index (0–11) shown in the month dropdown for `year`.
 * Uses the runtime clock so the current-year cap moves forward over time.
 *
 * @param {number} year
 * @param {Date} [now] — inject for tests
 * @returns {number} 0–11
 */
export function getMaxSelectableMonthIndex(year, now = new Date()) {
  const cy = now.getFullYear()
  const cm = now.getMonth()
  if (year < cy) return 11
  if (year > cy) return 11
  return Math.max(0, cm - 1)
}

/**
 * Month indices for the dropdown, Jan → Dec, capped by `getMaxSelectableMonthIndex`.
 *
 * @param {number} year
 * @param {Date} [now]
 * @returns {number[]}
 */
export function getSelectableMonthIndicesForYear(year, now = new Date()) {
  const max = getMaxSelectableMonthIndex(year, now)
  return Array.from({ length: max + 1 }, (_, i) => i)
}

/**
 * Up to three calendar months in the same year, ending at `anchorMonthIndex`:
 * [anchor-2, anchor-1, anchor] clamped at January (e.g. June → Apr, May, Jun).
 *
 * @param {number} anchorMonthIndex 0–11
 * @returns {number[]}
 */
export function getThreeMonthWindowIndices(anchorMonthIndex) {
  const start = Math.max(0, anchorMonthIndex - 2)
  const out = []
  for (let m = start; m <= anchorMonthIndex; m += 1) {
    out.push(m)
  }
  return out
}
