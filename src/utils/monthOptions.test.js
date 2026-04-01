import { describe, it, expect } from 'vitest'
import {
  getMaxSelectableMonthIndex,
  getSelectableMonthIndicesForYear,
  getThreeMonthWindowIndices,
} from './monthOptions'

describe('getThreeMonthWindowIndices', () => {
  it('returns Apr–Jun when anchored at June (index 5)', () => {
    expect(getThreeMonthWindowIndices(5)).toEqual([3, 4, 5])
  })

  it('returns Jan–Feb when anchored at February', () => {
    expect(getThreeMonthWindowIndices(1)).toEqual([0, 1])
  })

  it('returns only January when anchored at January', () => {
    expect(getThreeMonthWindowIndices(0)).toEqual([0])
  })
})

describe('getMaxSelectableMonthIndex', () => {
  it('returns 11 for years before “now”', () => {
    const now = new Date(2026, 3, 1)
    expect(getMaxSelectableMonthIndex(2025, now)).toBe(11)
  })

  it('returns last completed month for current year (April → March)', () => {
    const now = new Date(2026, 3, 1)
    expect(getMaxSelectableMonthIndex(2026, now)).toBe(2)
  })
})

describe('getSelectableMonthIndicesForYear', () => {
  it('returns 0..11 for a past year', () => {
    const now = new Date(2026, 3, 1)
    const opts = getSelectableMonthIndicesForYear(2025, now)
    expect(opts).toHaveLength(12)
    expect(opts[0]).toBe(0)
    expect(opts[11]).toBe(11)
  })

  it('returns Jan–Mar for current year when March is last completed', () => {
    const now = new Date(2026, 3, 1)
    expect(getSelectableMonthIndicesForYear(2026, now)).toEqual([0, 1, 2])
  })
})
