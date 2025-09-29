"use client";
import SummaryCard from "./SummaryCard.jsx";
import SalesChart from "./SalesChart.jsx";
import TargetChart from "./TargetProgress.jsx";
import "../styles/Dashboard.scss";
import StatisticsChart from "./StatisticsChart.jsx";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="summary">
        <SummaryCard />
      </div>

      <div className="sales">
        <SalesChart />
      </div>

      <div className="target">
        <TargetChart />
      </div>

      <div className="statistics">
        <StatisticsChart/>
      </div>

    </div>
  );
}
