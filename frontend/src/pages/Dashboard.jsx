import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCard from "../components/SummaryCard";

function Dashboard() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");

  const logout = () => {
    sessionStorage.removeItem("token");
    navigate("/");
  };

  const loadExpenses = async () => {
    try {
      const res = await API.get("/expenses/");
      setExpenses(res.data);
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Please login again to view expenses.");
        return;
      }

      setError("Could not load expenses.");
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  return (
    <div>
      <h1>Expense Tracker</h1>
      <button type="button" onClick={logout}>
        Logout
      </button>

      <SummaryCard expenses={expenses} />

      <ExpenseForm loadExpenses={loadExpenses} />

      {error && <p>{error}</p>}

      <ExpenseList expenses={expenses} loadExpenses={loadExpenses} />
    </div>
  );
}

export default Dashboard;
