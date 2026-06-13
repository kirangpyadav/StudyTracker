import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
    { path: "/", label: "Dashboard", icon: "🏠" },
    { path: "/analytics", label: "Analytics", icon: "📊" },
    { path: "/reports", label: "Reports", icon: "📄" },
    { path: "/streaks", label: "Streaks", icon: "🔥" },
    { path: "/subjects", label: "Subjects", icon: "📚" },
    { path: "/export", label: "Export", icon: "📥" }
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon">📖</span>
                <h1>Study Tracker Pro</h1>
            </div>
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default Sidebar;
