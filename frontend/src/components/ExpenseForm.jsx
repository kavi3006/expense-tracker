import { useState } from "react";
import API from "../services/api";

function ExpenseForm({ loadExpenses }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const addExpense = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/expenses", {
        amount: Number(amount),
        category,
        description,
        expense_date: date,
      });

      setAmount("");
      setCategory("");
      setDescription("");
      setDate("");

      loadExpenses();
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Please login again before adding an expense.");
        return;
      }

      setError(err.response?.data?.detail || "Could not add expense.");
    }
  };

  return (
    <form onSubmit={addExpense}>
      <h3>Add Expense</h3>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        required
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        required
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        required
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="date"
        value={date}
        required
        onChange={(e) => setDate(e.target.value)}
      />

      <button>Add</button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default ExpenseForm;
