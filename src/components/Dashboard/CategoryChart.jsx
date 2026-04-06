import { Pie } from "react-chartjs-2";
import { useMemo } from "react";

const CategoryChart = ({ data }) => {
  if (!data || data.length === 0)
    return <p className="text-gray-400 text-sm">No data</p>;

  const categoryMap = {};

  data.forEach((tx) => {
    if (tx.type === "expense") {
      categoryMap[tx.category] =
        (categoryMap[tx.category] || 0) + tx.amount;
    }
  });

  const labels = Object.keys(categoryMap);
  const values = Object.values(categoryMap);

  if (labels.length === 0)
    return <p className="text-gray-400 text-sm">No expense data</p>;

 
  const colors = [
    "#f472b6", // pink
    "#a78bfa", // purple
    "#818cf8", // indigo
    "#34d399", // green
    "#fbbf24", // yellow
    "#60a5fa", // blue
  ];

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: labels.map((_, i) => colors[i % colors.length]),
          borderWidth: 0,
        },
      ],
    }),
    [labels, values]
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          padding: 10,
        },
      },
    },
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 h-full flex flex-col">
      <h2 className="text-gray-600 text-sm font-semibold mb-2">
        Expense by Category
      </h2>

      <div className="flex-1 relative">
        <Pie
          key={labels.join(",")}
          data={chartData}
          options={options}
        />
      </div>
    </div>
  );
};

export default CategoryChart;