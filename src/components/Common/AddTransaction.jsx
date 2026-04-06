import { useState } from "react";
import { useApp } from "../../context/AppContext";

const AddTransaction = ({ onClose }) => {
  const { role, addTransaction } = useApp();

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction({
      ...form,
      amount: Number(form.amount),
    });

    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });

    onClose && onClose(); 
  };

  const handleClose = () => {
    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
    onClose && onClose();
  };

  return (
    <div className="relative mt-4">
      
      <form
        onSubmit={handleSubmit}
        className="
          p-5 rounded-xl shadow-lg
          bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
          text-white relative
        "
      >
        
        <button
          type="button"
          onClick={handleClose}
          className="
            absolute top-3 right-3
            text-white text-lg
            hover:scale-110
            transition
          "
        >
          Reset
        </button>

        <h3 className="font-semibold text-lg mb-4">
          Add Transaction
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="p-2 rounded-lg bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            required
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="p-2 rounded-lg bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            required
          />

          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="p-2 rounded-lg bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
            required
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="p-2 rounded-lg bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white"
          >
            <option className="text-black" value="expense">Expense</option>
            <option className="text-black" value="income">Income</option>
          </select>
        </div>

        <button
          className="
            mt-4 w-full
            bg-white text-purple-600
            font-semibold py-2 rounded-lg
            hover:bg-gray-100 transition
          "
        >
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;