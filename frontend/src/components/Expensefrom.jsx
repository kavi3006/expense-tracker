import { useState } from "react";
import API from "../services/api";

function ExpenseForm({ loadExpenses }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = async (e) => {
    e.preventDefault();

    await API.post("/expenses", {
      title,
      amount,
    });

    setTitle("");
    setAmount("");

    loadExpenses();
  };

  return (
    <form onSubmit={addExpense}>
      <h3>Add Expense</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
}

export default ExpenseForm;