"use client";

import { useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import Sidebar from "./Components/Sidebar.jsx";
import "./styles/layout.scss";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <html>
    <body>
    <div className={`layout ${sidebarOpen ? "sidebar-open" : "sidebar-collapsed"}`}>
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main Area */}
      <div className="main-area">
        {/* Navbar */}
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Content */}
        <div className="content">{children}</div>
      </div>
    </div>
    </body>
    </html>
  );
}


