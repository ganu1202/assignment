'use client';
import "../styles/SalesChart.scss";
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from 'chart.js';

// ✅ Register chart modules
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

export default function SalesChart() {

  const data = {
    labels: [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ],
    datasets: [
      {
        label: 'Sales',
        data: [150, 370, 180, 290, 170, 180, 280, 90, 210, 370, 260, 90],
        backgroundColor: '#3f52ff',
        borderRadius: 6,
        barThickness: 28,
        maxBarThickness: 30,
        categoryPercentage: 0.6, // 👈 fix bar alignment
        barPercentage: 0.9,      // 👈 keep spacing consistent
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    layout: {
      padding: { left: 0, right: 0, top: 0, bottom: 0 }, // 👈 remove default padding
    },
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 11 },
          color: '#64748b',
          padding: 4,
        },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
          color: 'rgba(0,0,0,0.05)',
        },
        ticks: {
          stepSize: 100,
          font: { size: 11 },
          color: '#64748b',
          padding: 6,
        },
        border: { display: false },
      },
    },
  };

  return (
    <div className="chartContainer">
      <div className="chartHeader">
        <h2 className="chartTitle">Monthly Sales</h2>
        <span className="chartMenu">⋮</span>
      </div>
      <div className="chartBody">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
