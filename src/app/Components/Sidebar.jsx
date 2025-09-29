"use client";

import {
  ChartNoAxesColumn,
  LayoutDashboard,
  ChevronDown,
  ChevronUp,
  Bot,
  ShoppingCart,
  Calendar,
  CircleUser,
  BookCheck,
  BookText,
  Table,
  BookOpen,
  MessageCircleMore,
  Headphones,
  Mail,
} from "lucide-react";
import "../styles/sidebar.scss";
import { useState } from "react";

export default function Sidebar({ isOpen = true }) {
  const [openMenus, setOpenMenus] = useState({
    dashboard: false,
    AIAssistant: false,
    Ecommerce: false,
    Task: false,
    Forms: false,
    Tables: false,
    Pages: false,
    SupportTicket: false,
    Email: false,
    Charts: false,
    UIElements: false,
    Authentication: false,
  });

  const toggleMenu = (menuKey) => {
    setOpenMenus((prev) => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      {/* HEADER */}
      <div className="sidebar-header">
        <ChartNoAxesColumn className="sidebar-item-icon" />
        {isOpen && <h3 className="sidebar-item-text">Tail Admin</h3>}
      </div>

      {/* MENU */}
      <nav className="menu" aria-label="Main menu">
        {isOpen && <h4>Menu</h4>}
        <ul>
          {/* Dashboard */}
          <li className="menu-item" onClick={() => toggleMenu("dashboard")}>
            <div className="menu-title">
              <LayoutDashboard className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Dashboard</span>}
              {isOpen && (openMenus.dashboard ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.dashboard && (
              <ul className="submenu">
                <li>Overview</li>
                <li>Analytics</li>
                <li>CRM</li>
                <li>Sales</li>
              </ul>
            )}
          </li>

          {/* AI Assistant */}
          <li className="menu-item" onClick={() => toggleMenu("AIAssistant")}>
            <div className="menu-title">
              <Bot className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">AI Assistant</span>}
              {isOpen && (openMenus.AIAssistant ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.AIAssistant && (
              <ul className="submenu">
                <li>Text Generator</li>
                <li>Image Generator</li>
                <li>Code Generator</li>
                <li>Video Generator</li>
              </ul>
            )}
          </li>

          {/* E-commerce */}
          <li className="menu-item" onClick={() => toggleMenu("Ecommerce")}>
            <div className="menu-title">
              <ShoppingCart className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">E-commerce</span>}
              {isOpen && (openMenus.Ecommerce ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Ecommerce && (
              <ul className="submenu">
                <li>Products</li>
                <li>Add Product</li>
                <li>Billing</li>
                <li>Invoices</li>
                <li>Single Invoice</li>
                <li>Create Invoice</li>
                <li>Transactions</li>
                <li>Single Transaction</li>
              </ul>
            )}
          </li>

          {/* Calendar */}
          <li className="menu-item">
            <div className="menu-title">
              <Calendar className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Calendar</span>}
            </div>
          </li>

          {/* User Profile */}
          <li className="menu-item">
            <div className="menu-title">
              <CircleUser className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">User Profile</span>}
            </div>
          </li>

          {/* Task */}
          <li className="menu-item" onClick={() => toggleMenu("Task")}>
            <div className="menu-title">
              <BookCheck className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Task</span>}
              {isOpen && (openMenus.Task ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Task && (
              <ul className="submenu">
                <li>List</li>
                <li>Kanban</li>
              </ul>
            )}
          </li>

          {/* Forms */}
          <li className="menu-item" onClick={() => toggleMenu("Forms")}>
            <div className="menu-title">
              <BookText className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Forms</span>}
              {isOpen && (openMenus.Forms ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Forms && (
              <ul className="submenu">
                <li>Form Elements</li>
                <li>Form Layout</li>
              </ul>
            )}
          </li>

          {/* Tables */}
          <li className="menu-item" onClick={() => toggleMenu("Tables")}>
            <div className="menu-title">
              <Table className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Tables</span>}
              {isOpen && (openMenus.Tables ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Tables && (
              <ul className="submenu">
                <li>Basic Tables</li>
                <li>Data Tables</li>
              </ul>
            )}
          </li>

          {/* Pages */}
          <li className="menu-item" onClick={() => toggleMenu("Pages")}>
            <div className="menu-title">
              <BookOpen className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Pages</span>}
              {isOpen && (openMenus.Pages ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Pages && (
              <ul className="submenu">
                <li>File Manager</li>
                <li>Pricing Tables</li>
                <li>FAQ</li>
                <li>API Keys</li>
                <li>Integrations</li>
                <li>Blank Page</li>
                <li>404 Error</li>
                <li>500 Error</li>
                <li>503 Error</li>
                <li>Coming Soon</li>
                <li>Maintenance</li>
                <li>Success</li>
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {/* SUPPORT */}
      <div className="support">
        {isOpen && <h4>Support</h4>}
        <ul>
          <li className="menu-item">
            <div className="menu-title">
              <MessageCircleMore className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Chat</span>}
            </div>
          </li>

          <li className="menu-item" onClick={() => toggleMenu("SupportTicket")}>
            <div className="menu-title">
              <Headphones className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Support ticket</span>}
              {isOpen &&
                (openMenus.SupportTicket ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.SupportTicket && (
              <ul className="submenu">
                <li>Ticket List</li>
                <li>Ticket Reply</li>
              </ul>
            )}
          </li>

          <li className="menu-item" onClick={() => toggleMenu("Email")}>
            <div className="menu-title">
              <Mail className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Email</span>}
              {isOpen && (openMenus.Email ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Email && (
              <ul className="submenu">
                <li>Inbox</li>
                <li>Details</li>
              </ul>
            )}
          </li>
        </ul>
      </div>

      {/* OTHERS */}
      <div className="others">
        {isOpen && <h4>Others</h4>}
        <ul>
          <li className="menu-item" onClick={() => toggleMenu("Charts")}>
            <div className="menu-title">
              <Table className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Charts</span>}
              {isOpen && (openMenus.Charts ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Charts && (
              <ul className="submenu">
                <li>Line Chart</li>
                <li>Bar Chart</li>
              </ul>
            )}
          </li>

          <li className="menu-item" onClick={() => toggleMenu("UIElements")}>
            <div className="menu-title">
              <BookText className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">UI Elements</span>}
              {isOpen && (openMenus.UIElements ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.UIElements && (
              <ul className="submenu">
                <li>Alerts</li>
                <li>Avatars</li>
              </ul>
            )}
          </li>

          <li className="menu-item" onClick={() => toggleMenu("Authentication")}>
            <div className="menu-title">
              <BookOpen className="sidebar-item-icon" />
              {isOpen && <span className="sidebar-item-text">Authentication</span>}
              {isOpen &&
                (openMenus.Authentication ? <ChevronUp /> : <ChevronDown />)}
            </div>

            {isOpen && openMenus.Authentication && (
              <ul className="submenu">
                <li>Sign In</li>
                <li>Sign Up</li>
                <li>Reset Password</li>
                <li>Two Step Verification</li>
              </ul>
            )}
          </li>
        </ul>
      </div>

      {/* FOOTER */}
      {isOpen && (
        <div className="footer">
          <h4>#1 Tailwind CSS Dashboard</h4>
          <p>Leading Tailwind CSS Admin Template with 400+ UI Components and Pages.</p>
          <button className="purchaseBtn">Purchase Plan</button>
        </div>
      )}
    </aside>
  );
}
