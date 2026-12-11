import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import TransactionForm from '../components/TransactionForm.jsx'
import { useStore } from '../context/StoreContext.jsx'
import { formatAMD } from '../utils/transactions.js'

export default function TransactionDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { transactions, updateTransaction, deleteTransaction } = useStore()
  const [editing, setEditing] = useState(false)
  const t = transactions.find((item) => item.id === id)

  if (!t) return <p>Transaction not found. <Link to="/">Back to list</Link></p>

  const remove = () => {
    if (!window.confirm('Delete this transaction?')) return
    deleteTransaction(id)
    navigate('/')
  }

  return (
    <section>
      <Link to="/">← Back to list</Link>
      <h2>Transaction details</h2>
      {editing ? (
        <TransactionForm
          initial={t}
          submitLabel="Save"
          onCancel={() => setEditing(false)}
          onSubmit={(data) => { updateTransaction(id, data); setEditing(false) }}
        />
      ) : (
        <>
          <dl>
            <dt>Type</dt><dd>{t.type === 'income' ? 'Income' : 'Expense'}</dd>
            <dt>Amount</dt><dd className={t.type}>{formatAMD(t.amount)}</dd>
            <dt>Date</dt><dd>{t.date}</dd>
            <dt>Category</dt><dd>{t.category}</dd>
            <dt>Note</dt><dd>{t.note || '—'}</dd>
          </dl>
          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button className="danger" onClick={remove}>Delete</button>
          </div>
        </>
      )}
    </section>
  )
}
