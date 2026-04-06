import { Line } from "react-chartjs-2";

const BalanceChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <p>No chart data available</p>;
  }

  const chartData = {
    labels: data.map(d => d.date),
    datasets: [
      {
        label: "Expense",
        data: data.map(d => d.amount),
        borderColor: "blue",
        tension: 0.3,
      },
    ],
  };

  return <Line data={chartData} />;
};

export default BalanceChart;