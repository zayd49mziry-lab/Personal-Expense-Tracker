import { useState } from 'react'
import Summary from '../components/Summary.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { currentMonth, filterTransactions, formatAMD, totals } from '../utils/transactions.js'

export default function MonthlyBudget() {
  const { transactions, budgets, setBudget } = useStore()
  const [month, setMonth] = useState(currentMonth())
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const monthly = filterTransactions(transactions, { month })
  const { expense } = totals(monthly)
  const budget = budgets[month]
  const remaining = budget === undefined ? 0 : (Math.round(budget * 100) - Math.round(expense * 100)) / 100

  const byCategory = Object.entries(
    Object.groupBy(monthly.filter((t) => t.type === 'expense'), (t) => t.category),
  ).map(([name, list]) => [name, totals(list).expense])

  const save = (e) => {
    e.preventDefault()
    const value = Number(input)
    if (!Number.isFinite(value) || value <= 0) {
      setError('Budget must be a positive number.')
      return
    }
    setBudget(month, value)
    setInput('')
    setError('')
  }

  return (
    <section>
      <h2>Monthly budget</h2>
      <div className="filters">
        <label>
          Month
          <input
            type="month"
            value={month}
            // The budget page always needs a month, so ignore "clear".
            onChange={(e) => e.target.value && setMonth(e.target.value)}
          />
        </label>
      </div>

      <form onSubmit={save} noValidate className="filters">
        <label>
          Budget (AMD)
          <input type="number" min="0.01" step="0.01" value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
        <button type="submit">Save budget</button>
        {budget !== undefined && (
          <button type="button" className="secondary" onClick={() => setBudget(month, null)}>Remove budget</button>
        )}
      </form>
      {error && <small>{error}</small>}

      <Summary transactions={monthly} />

      {budget === undefined ? (
        <p>No budget set for this month.</p>
      ) : (
        <div className="card">
          <p>Budget: <b>{formatAMD(budget)}</b></p>
          <p>Spent: <b>{formatAMD(expense)}</b></p>
          <p className={remaining < 0 ? 'expense' : 'income'}>
            {remaining < 0 ? `Over budget by ${formatAMD(-remaining)}` : `Remaining: ${formatAMD(remaining)}`}
          </p>
          <progress max={budget} value={Math.min(expense, budget)} />
        </div>
      )}

      {byCategory.length > 0 && (
        <>
          <h3>Spending by category</h3>
          <ul>
            {byCategory.map(([name, sum]) => <li key={name}>{name}: {formatAMD(sum)}</li>)}
          </ul>
        </>
      )}
    </section>
  )
}
