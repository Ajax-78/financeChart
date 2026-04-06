const SummaryCard = ({ title, value }) => {
  return (
    <div className="
      rounded-xl p-5
      bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
      shadow-lg
      text-white
      transition duration-300
      hover:scale-105 hover:shadow-xl
    ">
      <h2 className="text-sm font-medium opacity-90">
        {title}
      </h2>

      <p className="text-3xl font-bold mt-2">
        ₹{value}
      </p>
    </div>
  );
};

export default SummaryCard;