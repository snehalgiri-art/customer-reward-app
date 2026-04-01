import { describe, it, expect } from 'vitest'
import { calculatePointsForTransaction } from './rewardPoints'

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
