"use client";

import { Users, PackageSearch } from "lucide-react";
import "../styles/SummaryCard.scss";

export default function SummaryCard() {
  return (
    <div className="dashboard">
      <div className="summaryGrid">
        {/* Customers Card */}
        <div className="card">
          <div className="topRow">
            <div className="iconWrapper customers">
              <Users />
            </div>
            <h3 className="title">Customers</h3>
          </div>
          <div className="bottomRow">
            <p className="value">3,782</p>
            <span className="up">↑ 11.01%</span>
          </div>
        </div>

        {/* Orders Card */}
        <div className="card">
          <div className="topRow">
            <div className="iconWrapper orders">
              <PackageSearch />
            </div>
            <h3 className="title">Orders</h3>
          </div>
          <div className="bottomRow">
            <p className="value">5,359</p>
            <span className="down">↓ 9.05%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
