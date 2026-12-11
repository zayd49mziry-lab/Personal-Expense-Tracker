import { formatAMD, totals } from '../utils/transactions.js'

export default function Summary({ transactions }) {
  const { income, expense, balance } = totals(transactions)
  return (
    <div className="summary">
      <div className="card">Income<strong className="income">{formatAMD(income)}</strong></div>
      <div className="card">Expenses<strong className="expense">{formatAMD(expense)}</strong></div>
      <div className="card">Balance<strong data-testid="balance">{formatAMD(balance)}</strong></div>
    </div>
  )
}
