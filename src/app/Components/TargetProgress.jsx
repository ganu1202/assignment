'use client';
import "../styles/Target.scss"
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const TargetChart = () => {
  const value = 75.55; // %
  const delta = +10;   // %

  const data = {
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: ['#3f52ff', '#e5e7eb'], // blue + light gray
        borderWidth: 0,
        cutout: '90%', // thickness of ring
        rotation: -90, // start at top
        circumference: 180, // half-circle
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: { enabled: false },
      legend: { display: false },
    },
  };

  return (
    <div className="targetCard">
      {/* Header */}
      <div className="targetHeader">
        <div>
        <h2 className="targetTitle">Monthly Target</h2>
        <p className="targetSubtitle">Target you’ve set for each month</p>
      </div> 
        <span className="targetMenu">⋮</span>
      </div>

      {/* Chart */}
      <div className="targetChart">
        <Doughnut data={data} options={options} />
        <div className="targetValue">
          <h3>{value}%</h3>
          <span className="delta">+{delta}%</span>
        </div>
      </div>

      {/* Text */}
      <p className="targetText">
        You earn <strong>$3287</strong> today, it’s higher than last month.
        <br />
        Keep up your good work!
      </p>

      {/* Footer Stats */}
      <div className="targetFooter">
        <div>
          <p>Target</p>
          <h4>$20K <span className="down">↓</span></h4>
        </div>
        <div>
          <p>Revenue</p>
          <h4>$20K <span className="up">↑</span></h4>
        </div>
        <div>
          <p>Today</p>
          <h4>$20K <span className="up">↑</span></h4>
        </div>
      </div>
    </div>
  );
};

export default TargetChart;
