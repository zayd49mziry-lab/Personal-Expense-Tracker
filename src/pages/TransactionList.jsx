import { useState } from 'react'
import { Link } from 'react-router-dom'
import Summary from '../components/Summary.jsx'
import TransactionForm from '../components/TransactionForm.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { CATEGORIES, currentMonth, filterTransactions, formatAMD } from '../utils/transactions.js'

export default function TransactionList() {
  const { transactions, addTransaction, deleteTransaction } = useStore()
  const [month, setMonth] = useState(currentMonth())
  const [category, setCategory] = useState('')

  const visible = filterTransactions(transactions, { month, category }).sort((a, b) =>
    b.date.localeCompare(a.date),
  )

  const add = (data) => {
    addTransaction(data)
    // Show the month of the new record so it does not seem to disappear.
    setMonth(data.date.slice(0, 7))
    setCategory('')
  }

  const remove = (t) => {
    if (window.confirm(`Delete this ${t.type} of ${formatAMD(t.amount)}?`)) deleteTransaction(t.id)
  }

  return (
    <>
      <section>
        <h2>Add transaction</h2>
        <TransactionForm submitLabel="Add" onSubmit={add} />
      </section>

      <section>
        <h2>Transactions</h2>
        <div className="filters">
          <label>
            Month
            <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
          </label>
          <label>
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {Object.entries(CATEGORIES).map(([type, list]) => (
                <optgroup key={type} label={type === 'income' ? 'Income' : 'Expense'}>
                  {list.map((c) => <option key={c}>{c}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <button className="secondary" onClick={() => { setMonth(''); setCategory('') }}>
            Show all
          </button>
        </div>

        <Summary transactions={visible} />

        {visible.length === 0 ? (
          <p>No transactions found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Date</th><th>Type</th><th>Category</th><th>Amount</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {visible.map((t) => (
                  <tr key={t.id}>
                    <td>{t.date}</td>
                    <td>{t.type === 'income' ? 'Income' : 'Expense'}</td>
                    <td>{t.category}</td>
                    <td className={t.type}>{t.type === 'income' ? '+' : '−'}{formatAMD(t.amount)}</td>
                    <td className="actions">
                      <Link to={`/transactions/${t.id}`}>View / Edit</Link>
                      <button className="danger" onClick={() => remove(t)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
