import { useApp } from "../../context/AppContext";
import TransactionItem from "./TransactionItem";

const TransactionList = () => {
  const { transactions, filter } = useApp();

const filtered = transactions.filter(tx =>
  tx.category.toLowerCase().includes((filter || "").toLowerCase())
);
  if (filtered.length === 0) {
    return (
      <p className="text-gray-400 text-sm text-center mt-4">
        No transactions found
      </p>
    );
  }

  return (
    <div className="bg-white shadow-md rounded-xl p-4 space-y-2">
      <h2 className="text-sm font-semibold text-gray-600 mb-2">
        Recent Transactions
      </h2>

      {filtered.map((tx) => (
        <TransactionItem key={tx.id} tx={tx} />
      ))}
    </div>
  );
};

export default TransactionList;