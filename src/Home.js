import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { FaCog, FaUser } from "react-icons/fa";
function App() {
  return (
    <div>
      {/* Header */}
      <header className="header">
        <div className="header-left">
         <h1 className="company-logo">Sure <span id='small'>Man</span></h1>
        </div>
        <nav className="header-right">
          <ul>
                <li>
                    <Link to="/settings" className="nav-item">
                        <FaCog className="icon" />
                        <span>Settings</span>
                    </Link>
                </li>
                <li>
                    <Link to="/profile" className="nav-item">
                        <FaUser className="icon" />
                        <span>Profile</span>
                    </Link>
                </li>
          </ul>
        </nav>
      </header>

      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          <li><a href="#dashboard">Dashboard</a></li>
          <li><a href="#users">Users</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#orders">Orders</a></li>
          <li><a href="#reports">Reports</a></li>
          <li><a href="#settings">Settings</a></li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <h1>Welcome to Dashboard</h1>
        <p>This is where your page content will go.</p>
      </main>
    </div>
  );
}

export default App;
