import { NavLink, Route, Routes } from 'react-router-dom'
import TransactionList from './pages/TransactionList.jsx'
import TransactionDetails from './pages/TransactionDetails.jsx'
import MonthlyBudget from './pages/MonthlyBudget.jsx'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Personal Expense Tracker</h1>
        <nav>
          <NavLink to="/" end>Transactions</NavLink>
          <NavLink to="/budget">Monthly budget</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<TransactionList />} />
          <Route path="/transactions/:id" element={<TransactionDetails />} />
          <Route path="/budget" element={<MonthlyBudget />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </div>
  )
}
