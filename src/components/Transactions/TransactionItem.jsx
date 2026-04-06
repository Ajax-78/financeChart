import { useApp } from "../../context/AppContext";

const TransactionItem = ({ tx }) => {
  const { role, deleteTransaction } = useApp();

  const handleDelete = () => {
    if (role !== "admin") return;
    deleteTransaction(tx.id);
  };

  return (
    <div
      className="
        flex justify-between items-center p-3 rounded-xl mb-2
        bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
        text-white shadow-md
        hover:scale-[1.01] transition-all duration-200
      "
    >
      
      <div className="flex flex-col">
        <span className="font-semibold">{tx.category}</span>
        <span className="text-xs text-white/80">{tx.date}</span>
      </div>

      
      <div>
        <span
          className={`px-2 py-1 text-xs rounded-full font-medium ${
            tx.type === "expense"
              ? "bg-white/20 text-red-200"
              : "bg-white/20 text-green-200"
          }`}
        >
          {tx.type}
        </span>
      </div>

     
      <div className="flex items-center gap-4">
        <span
          className={`font-bold ${
            tx.type === "expense" ? "text-red-200" : "text-green-200"
          }`}
        >
          ₹{tx.amount}
        </span>

       
        {role === "admin" && (
          <button
            onClick={handleDelete}
            className="
              text-white/80 hover:text-red-300 text-sm
              transition
            "
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;