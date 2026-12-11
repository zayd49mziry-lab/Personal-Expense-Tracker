import { describe, expect, it } from 'vitest'
import { filterTransactions, totals, validate } from './transactions.js'

const salary = { type: 'income', amount: 10000, date: '2026-12-01', category: 'Salary' }
const food = { type: 'expense', amount: 2500, date: '2026-12-02', category: 'Food' }

describe('acceptance check', () => {
  it('10000 income - 2500 expense = 7500 balance', () => {
    expect(totals([salary, food])).toEqual({ income: 10000, expense: 2500, balance: 7500 })
  })
})

describe('rules', () => {
  it.each([0, -5, '', 'abc'])('rejects amount %j', (amount) => {
    expect(validate({ ...food, amount }).amount).toBeDefined()
  })

  it('keeps income and expense categories separate', () => {
    expect(validate({ ...food, type: 'income' }).category).toBeDefined()
  })

  it('rejects unknown types', () => {
    expect(validate({ ...food, type: 'transfer' }).type).toBeDefined()
  })

  it('filters by month and category', () => {
    const old = { ...food, date: '2026-11-30' }
    expect(filterTransactions([salary, food, old], { month: '2026-12' })).toEqual([salary, food])
    expect(filterTransactions([salary, food, old], { month: '2026-12', category: 'Food' })).toEqual([food])
  })
})
