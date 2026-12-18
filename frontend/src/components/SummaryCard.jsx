function SummaryCard({ expenses }) {
  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div>
      <h2>Total Expense</h2>
      <h3>₹{total}</h3>
    </div>
  );
}

export default SummaryCard;