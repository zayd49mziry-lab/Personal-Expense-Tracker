import { useState } from 'react'
import { CATEGORIES, today, validate } from '../utils/transactions.js'

const emptyForm = () => ({
  type: 'expense',
  amount: '',
  date: today(),
  category: CATEGORIES.expense[0],
  note: '',
})

export default function TransactionForm({ initial, submitLabel, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    initial ? { ...initial, amount: String(initial.amount) } : emptyForm(),
  )
  const [errors, setErrors] = useState({})

  const change = (e) => {
    const { name, value } = e.target
    setForm((f) => ({
      ...f,
      [name]: value,
      // A new type needs a category that belongs to that type.
      ...(name === 'type' ? { category: CATEGORIES[value][0] } : {}),
    }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit({
      type: form.type,
      amount: Number(form.amount),
      date: form.date,
      category: form.category,
      note: (form.note ?? '').trim(),
    })
    if (!initial) setForm(emptyForm())
  }

  return (
    <form onSubmit={submit} noValidate className="grid">
      <label>
        Type
        <select name="type" value={form.type} onChange={change}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        {errors.type && <small>{errors.type}</small>}
      </label>
      <label>
        Amount (AMD)
        <input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} />
        {errors.amount && <small>{errors.amount}</small>}
      </label>
      <label>
        Date
        <input name="date" type="date" value={form.date} onChange={change} />
        {errors.date && <small>{errors.date}</small>}
      </label>
      <label>
        Category
        <select name="category" value={form.category} onChange={change}>
          {CATEGORIES[form.type].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        {errors.category && <small>{errors.category}</small>}
      </label>
      <label className="wide">
        Note (optional)
        <input name="note" maxLength="200" value={form.note ?? ''} onChange={change} />
      </label>
      <div className="wide actions">
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  )
}
