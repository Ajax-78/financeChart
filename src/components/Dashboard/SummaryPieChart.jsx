import { Pie } from "react-chartjs-2";

const SummaryPieChart = ({ income, expense }) => {
  const balance = income - expense;

  const data = {
    labels: ["Income", "Expense", "Balance"],
    datasets: [
      {
        data: [income, expense, balance > 0 ? balance : 0],
        backgroundColor: ["#22c55e", "#ef4444", "#3b82f6"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="w-full h-[84%]">
      
      <h2 className="text-gray-500 mb-2 text-sm">
        Financial Overview
      </h2>

      {/* Chart Container */}
      <div className="w-full h-[200px] sm:h-[220px] md:h-full">
        <Pie
          key={`${income}-${expense}`}
          data={data}
          options={options}
        />
      </div>
    </div>
  );
};

export default SummaryPieChart;