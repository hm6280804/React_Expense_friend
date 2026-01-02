import React, {useRef, useState, useEffect} from 'react'

function ExpenseForm({onAddExpense}) {
  const [title, setTitle] = useState()
  const [amount, setAmount] = useState()
  const titleRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!title || !amount) return alert("please fill all the fields")
    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount)
    }  

    onAddExpense(newExpense)
    setTitle("")
    setAmount("")
    titleRef.current.focus();
  }
  return (
    <form className="form" onSubmit={handleSubmit}>
        <input onChange={(e) => setTitle(e.target.value)} ref={titleRef} type="text" className="field" id="title" placeholder="Expense Title" />
        <input onChange={(e) => setAmount(e.target.value)} type="number" className="field" id="amount" placeholder="Amount" />
        <input type="submit" id="submit" className="field" value="Add Expense" />
    </form>
  )
}

export default ExpenseForm