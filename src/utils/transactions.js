export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Gift', 'Other income'],
  expense: ['Food', 'Transport', 'Housing', 'Utilities', 'Health', 'Entertainment', 'Shopping', 'Other expense'],
}

/** Today's date as YYYY-MM-DD in the user's local time zone. */
export function today() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const currentMonth = () => today().slice(0, 7)

export function formatAMD(value) {
  return `${value.toLocaleString('en-US', { maximumFractionDigits: 2 })} AMD`
}

/** Returns an object of error messages. An empty object means the data is valid. */
export function validate({ type, amount, date, category }) {
  const errors = {}
  if (type !== 'income' && type !== 'expense') {
    errors.type = 'Choose income or expense.'
  }
  const number = Number(amount)
  if (!Number.isFinite(number) || number <= 0) {
    errors.amount = 'Amount must be a positive number.'
  } else if (Math.round(number * 100) / 100 !== number) {
    errors.amount = 'Use at most 2 decimal places.'
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Choose a date.'
  }
  if (!CATEGORIES[type]?.includes(category)) {
    errors.category = 'Choose a category.'
  }
  return errors
}

/** Empty month or category means "all". */
export function filterTransactions(list, { month = '', category = '' } = {}) {
  return list.filter(
    (t) => (!month || t.date.startsWith(month)) && (!category || t.category === category),
  )
}

/** Sums in hundredths to avoid floating point errors. */
export function totals(list) {
  let income = 0
  let expense = 0
  for (const t of list) {
    const cents = Math.round(t.amount * 100)
    if (t.type === 'income') income += cents
    else if (t.type === 'expense') expense += cents
  }
  return { income: income / 100, expense: expense / 100, balance: (income - expense) / 100 }
}
