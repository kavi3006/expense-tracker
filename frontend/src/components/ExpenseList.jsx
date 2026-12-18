import { useState } from "react";
import API from "../services/api";

function formatExpenseDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return value;
  return `${day}/${month}/${year}`;
}

function ExpenseList({ expenses, loadExpenses }) {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    expense_date: "",
  });
  const [error, setError] = useState("");

  const startEdit = (expense) => {
    setEditingId(expense.id);
    setFormData({
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
      expense_date: expense.expense_date,
    });
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError("");
  };

  const updateExpense = async (expenseId) => {
    try {
      await API.put(`/expenses/${expenseId}`, {
        amount: Number(formData.amount),
        category: formData.category,
        description: formData.description,
        expense_date: formData.expense_date,
      });

      setEditingId(null);
      loadExpenses();
    } catch {
      setError("Could not update expense.");
    }
  };

  const deleteExpense = async (expenseId) => {
    try {
      await API.delete(`/expenses/${expenseId}`);
      loadExpenses();
    } catch {
      setError("Could not delete expense.");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <h3>Expenses</h3>
      {error && <p>{error}</p>}

      <table
        cellPadding="10"
        cellSpacing="0"
        style={{ width: "100%", textAlign: "center" }}
      >
        <thead>
          <tr>
            <th>Amount</th>
            <th>Category</th>
            <th>Description</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan="5">No expenses added yet</td>
            </tr>
          ) : (
            expenses.map((expense) => {
              const isEditing = editingId === expense.id;

              return (
                <tr key={expense.id}>
                  <td>
                    {isEditing ? (
                      <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                      />
                    ) : (
                      `₹${expense.amount}`
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                      />
                    ) : (
                      expense.category
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                      />
                    ) : (
                      expense.description
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <input
                        type="date"
                        name="expense_date"
                        value={formData.expense_date}
                        onChange={handleChange}
                      />
                    ) : (
                      formatExpenseDate(expense.expense_date)
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <>
                        <button type="button" onClick={() => updateExpense(expense.id)}>
                          Save
                        </button>
                        <button type="button" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button type="button" onClick={() => startEdit(expense)}>
                          Edit
                        </button>
                        <button type="button" onClick={() => deleteExpense(expense.id)}>
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;
