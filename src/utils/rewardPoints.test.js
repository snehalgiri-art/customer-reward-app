import { describe, it, expect } from 'vitest'
import {
  calculatePointsForTransaction,
  getYearMonthFromDateString,
} from './rewardPoints'

describe('calculatePointsForTransaction', () => {
  it('returns 90 for $120: (20×2) + (50×1)', () => {
    expect(calculatePointsForTransaction(120)).toBe(90)
  })

  it('returns 0 for amounts at or below $50', () => {
    expect(calculatePointsForTransaction(49)).toBe(0)
    expect(calculatePointsForTransaction(50)).toBe(0)
  })

  it('uses whole dollars only', () => {
    expect(calculatePointsForTransaction(120.99)).toBe(90)
  })
})

describe('getYearMonthFromDateString', () => {
  it('uses UTC calendar for Z timestamps (stable across timezones)', () => {
    expect(getYearMonthFromDateString('2024-01-01T06:00:00Z')).toEqual({
      year: 2024,
      monthIndex: 0,
    })
  })

  it('uses local calendar for plain YYYY-MM-DD', () => {
    const r = getYearMonthFromDateString('2025-10-08')
    expect(r).not.toBeNull()
    expect(r.year).toBe(2025)
    expect(r.monthIndex).toBe(9)
  })
})
