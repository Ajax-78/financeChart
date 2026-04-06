import SummaryCard from "../components/Dashboard/SummaryCard";
import TransactionList from "../components/Transactions/TransactionList";
import TransactionFilter from "../components/Transactions/TransactionFilter";
import RoleSwitcher from "../components/Common/RoleSwitcher";
import Insights from "../components/Insights/Insights";
import { useApp } from "../context/AppContext";
import BalanceChart from "../components/Dashboard/BalanceChart";
import SummaryPieChart from "../components/Dashboard/SummaryPieChart";
import AddTransaction from "../components/Common/AddTransaction";
import Navbar from "../components/Common/Navbar";
const DashboardPage = () => {
  const { transactions } = useApp();

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <Navbar />
      <RoleSwitcher />
      <AddTransaction />

      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard title="Balance" value={income - expense} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={expense} />
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="bg-white p-4 rounded-xl shadow h-84">
         
          <SummaryPieChart income={income} expense={expense} />
        </div>

        
        <div className="bg-white p-4 rounded-xl shadow h-84">
          <h2 className="font-semibold text-gray-700 mb-2 text-sm">
            Monthly Trend
          </h2>
          <BalanceChart data={transactions} />
        </div>

      </div>

      <TransactionFilter />
      <TransactionList  />

      <Insights />
    </div>
  );
};

export default DashboardPage;