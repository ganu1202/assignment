"use client";
import "../styles/navbar.scss";
import { Menu, Moon, Bell, CircleUserRound } from "lucide-react";

export default function Navbar({ onToggleSidebar }) {
  return (
    <div className="navbar">
      <button className="menu-btn" onClick={onToggleSidebar}>
        <Menu />
      </button>

      <div className="navbar-right">
        <button className="icon-btn">
          <Moon />
        </button>
        <button className="icon-btn">
          <Bell />
        </button>
        <button className="icon-btn">
          <CircleUserRound />
        </button>
      </div>
    </div>
  );
}
