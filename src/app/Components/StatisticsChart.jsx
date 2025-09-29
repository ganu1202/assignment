'use client';
import "../styles/StatisticsChart.scss"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function StatisticsChart() {
  const labels = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: [40, 30, 50, 40, 55, 40, 70, 100, 115, 130, 150, 140],
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96, 165, 250, 0.2)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Target',
        data: [180, 190, 170, 160, 175, 168, 172, 205, 225, 210, 240, 235],
        borderColor: '#3f52ff',
        backgroundColor: 'rgba(63, 82, 255, 0.2)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#475569' },
      },
      y: {
        beginAtZero: true,
        ticks: { color: '#475569' },
        grid: { color: '#f1f5f9' },
      },
    },
  };

  return (
    <div className="statisticsCard">
      {/* Header */}
      <div className="statisticsHeader">
        <div>
          <h2 className="statisticsTitle">Statistics</h2>
          <p className="statisticsSubtitle">Target you’ve set for each month</p>
        </div>
        <div className="statisticsTabs">
          <button className="tab active">Overview</button>
          <button className="tab">Sales</button>
          <button className="tab">Revenue</button>
        </div>
        <button className="calendarBtn">📅</button>
      </div>

      {/* Chart */}
      <div className="statisticsChart">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
