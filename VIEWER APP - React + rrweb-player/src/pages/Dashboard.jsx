import React, { useState } from "react";
import { Home, User, Settings, FileText, LogOut } from "lucide-react";
import { NavLink, Outlet } from "react-router";
import "../styles/Dashboard.css";

export default function DashboardLayout() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">SS</div>
        <nav className="sidebar-nav">
          <SidebarLink icon={<Home size={22} />} to="/dashboard" />
          <SidebarLink icon={<User size={22} />} to="/dashboard/account" />
          <SidebarLink icon={<Settings size={22} />} to="/dashboard/settings" />
          <SidebarLink icon={<FileText size={22} />} to="/dashboard/sessions" />
          <SidebarLink
            icon={<FileText size={22} />}
            to="/dashboard/site/lists"
          />
        </nav>
      </aside>

      {/* Main Section */}
      <div className="main-section">
        <header className="top-nav">
          <div className="logo-text">SessionSnap</div>
          <div className="profile-section">
            <button
              className="profile-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <User size={20} />
            </button>

            {showProfileMenu && (
              <div className="profile-menu">
                <div className="profile-info">
                  <div className="profile-name">John Doe</div>
                  <div className="profile-email">john@example.com</div>
                </div>
                <ul className="profile-options">
                  <li>My Account</li>
                  <li>Settings</li>
                  <li>
                    <LogOut size={16} style={{ marginRight: "8px" }} />
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ icon, to }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "sidebar-link active" : "sidebar-link"
      }
    >
      {icon}
    </NavLink>
  );
}
