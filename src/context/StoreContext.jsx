import { createContext, useContext, useEffect, useState } from 'react'

const StoreContext = createContext(null)

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback
    } catch {
      return fallback
    }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

export function StoreProvider({ children }) {
  const [transactions, setTransactions] = useStoredState('tracker.transactions', [])
  const [budgets, setBudgets] = useStoredState('tracker.budgets', {})

  const store = {
    transactions,
    budgets,
    addTransaction: (data) =>
      setTransactions((list) => [...list, { ...data, id: crypto.randomUUID() }]),
    updateTransaction: (id, data) =>
      setTransactions((list) => list.map((t) => (t.id === id ? { ...data, id } : t))),
    deleteTransaction: (id) => setTransactions((list) => list.filter((t) => t.id !== id)),
    // Passing null removes the budget for that month.
    setBudget: (month, amount) =>
      setBudgets((current) => {
        const next = { ...current }
        if (amount === null) delete next[month]
        else next[month] = amount
        return next
      }),
  }

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
