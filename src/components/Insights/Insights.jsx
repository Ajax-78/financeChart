import { useApp } from "../../context/AppContext";

const Insights = () => {
  const { transactions } = useApp();

  if (!transactions || transactions.length === 0) {
    return (
      <div className="p-5 rounded-xl shadow bg-gradient-to-br from-blue-900 to-black text-white">
        <h2 className="font-bold mb-2 text-lg">Insights</h2>
        <p className="text-gray-300">No data available</p>
      </div>
    );
  }

  const expenses = transactions.filter(t => t.type === "expense");

  const totalExpense = expenses.reduce((sum, tx) => sum + tx.amount, 0);

  const categoryTotals = {};
  expenses.forEach(tx => {
    categoryTotals[tx.category] =
      (categoryTotals[tx.category] || 0) + tx.amount;
  });

  const highestCategory =
    Object.keys(categoryTotals).length > 0
      ? Object.keys(categoryTotals).reduce((a, b) =>
          categoryTotals[a] > categoryTotals[b] ? a : b
        )
      : "N/A";

  const monthly = {};
  transactions.forEach(tx => {
    const month = tx.date.slice(0, 7);
    monthly[month] = (monthly[month] || 0) + tx.amount;
  });

  const months = Object.keys(monthly);

  let comparison = "Not enough data";
  if (months.length >= 2) {
    const last = monthly[months.length - 1];
    const prev = monthly[months.length - 2];

    if (last > prev) comparison = "Spending increased 📈";
    else if (last < prev) comparison = "Spending decreased 📉";
    else comparison = "Spending remained same";
  }

  const avgExpense =
    expenses.length > 0 ? Math.round(totalExpense / expenses.length) : 0;

  return (
    <div className="
      p-5 rounded-xl shadow-lg space-y-4
      bg-gradient-to-br from-blue-900 via-slate-900 to-black
      text-white
    ">
      <h2 className="font-bold text-xl tracking-wide">Insights</h2>

      
      <div className="grid grid-cols-2 gap-3 text-sm">
        
        <div className="bg-white/10 p-3 rounded-lg">
          💸 <p className="text-gray-300">Total Expense</p>
          <p className="font-semibold text-lg">₹{totalExpense}</p>
        </div>

        <div className="bg-white/10 p-3 rounded-lg">
          🏷️ <p className="text-gray-300">Top Category</p>
          <p className="font-semibold">{highestCategory}</p>
        </div>

        <div className="bg-white/10 p-3 rounded-lg">
          📊 <p className="text-gray-300">Avg Expense</p>
          <p className="font-semibold">₹{avgExpense}</p>
        </div>

        <div className="bg-white/10 p-3 rounded-lg">
          📅 <p className="text-gray-300">Trend</p>
          <p className="font-semibold">{comparison}</p>
        </div>
      </div>

      
      <div className="bg-white/10 p-3 rounded-lg text-sm border border-white/10">
        💡{" "}
        {highestCategory !== "N/A"
          ? `You spend most on ${highestCategory}. Try reducing this for better savings.`
          : "Start adding transactions to unlock insights."}
      </div>
    </div>
  );
};

export default Insights;