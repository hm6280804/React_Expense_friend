import { useEffect, useState } from 'react'
import './App.css'
import ExpenseList from './components/ExpenseList'
import ExpenseForm from './components/ExpenseForm'

function App() {
  const [expenses, setExpense] = useState(() => {
    const saved = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : []
  });

  const addExpense = (expense) => {
    setExpense((prev) => [...prev, expense])
  }

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  const deleteExpense = (id) => {
    setExpense((prev) => prev.filter((item) => item.id != id))
  }

  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0)
  return (
      <div className="container">
        <h1>Expense Tracker</h1>
        <ExpenseForm onAddExpense={addExpense}/>
        <h3>Total Expenses : {totalExpenses}Rs</h3>
        <ExpenseList expenses={expenses} onDelete={deleteExpense}/>
      </div>
      )
}
export default App
