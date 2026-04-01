import { describe, it, expect } from 'vitest'
import { buildCustomerMonthMatrix } from './customerMonthMatrix'

const ALL = 'all'

describe('buildCustomerMonthMatrix', () => {
  it('sums points per customer per month in the window', () => {
    const transactions = [
      {
        customerId: 'A',
        customerName: 'Ann',
        date: '2025-06-10',
        amount: 120,
      },
      {
        customerId: 'A',
        customerName: 'Ann',
        date: '2025-05-10',
        amount: 60,
      },
      {
        customerId: 'B',
        customerName: 'Bob',
        date: '2025-06-15',
        amount: 200,
      },
    ]
    const r = buildCustomerMonthMatrix(transactions, 2025, [4, 5], ALL, ALL)
    expect(r.monthColumns.map((c) => c.monthIndex)).toEqual([4, 5])
    const ann = r.rows.find((x) => x.customerId === 'A')
    const bob = r.rows.find((x) => x.customerId === 'B')
    expect(ann.byMonth[4]).toBe(10)
    expect(ann.byMonth[5]).toBe(90)
    expect(ann.rowTotal).toBe(100)
    expect(bob.byMonth[5]).toBe(250)
    expect(r.columnTotals[0]).toBe(10)
    expect(r.columnTotals[1]).toBe(340)
    expect(r.periodGrandTotal).toBe(350)
  })
})
