import { useApp } from "../../context/AppContext";

const TransactionFilter = () => {
  const { filter, setFilter } = useApp();

  const handleReset = () => {
    setFilter("");
  };

  return (
    <div className="flex gap-2 items-center">
      
      
      <input
        type="text"
        value={filter}
        placeholder="Search category..."
        onChange={(e) => setFilter(e.target.value)}
        className="
          flex-1 p-2 rounded-lg
          bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
          text-white placeholder-white/70
          focus:outline-none focus:ring-2 focus:ring-purple-300
        "
      />

      
      <button
        onClick={handleReset}
        className="
          px-3 py-2 rounded-lg
          bg-gray-100 text-gray-700
          hover:bg-gray-200
          transition
        "
      >
        Reset
      </button>
    </div>
  );
};

export default TransactionFilter;