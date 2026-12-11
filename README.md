# Personal Expense Tracker

React + Vite app to track income, spending and a monthly budget (AMD).

## Run it
Requires Node.js 22.12 or newer (https://nodejs.org).

1. Open this folder in VS Code (File > Open Folder).
2. Open the terminal (Terminal > New Terminal).
3. Run:

```
npm install
npm run dev
```

4. Open the address shown in the terminal (usually http://localhost:5173).

Other commands: `npm test` (tests), `npm run build` (production build).

## Pages
- Transactions: add, view, edit, delete, filter by month and category, see balance
- Transaction details: view, edit, delete one record
- Monthly budget: set a budget per month, see spent and remaining

## Rules
- Amounts must be positive.
- Income and expense are separate types with separate categories.
- Balance = income - expenses (for the records currently shown).

## Acceptance check
1. Add an Income of 10000.
2. Add an Expense of 2500 in the same month.
3. Balance shows 7,500 AMD.

## Structure
```
src/
  pages/        TransactionList, TransactionDetails, MonthlyBudget
  components/   TransactionForm, Summary
  context/      StoreContext (state saved in localStorage)
  utils/        validation, filtering, totals + tests
```
