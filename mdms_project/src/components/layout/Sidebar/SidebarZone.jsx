// src/components/layout/Sidebar/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const SidebarZone = () => {
 const menu = [
  { path: "/zone", label: "Dashboard" },
  { path: "/zone/meter-management", label: "Meter Management" },
  { path: "/zone/user-management", label: "User Management" },
  { path: "/zone/reports", label: "Reports & Analytics" },
  { path: "/zone/settings", label: "Settings & Notifications" },
];

  return (
    <aside className="w-64 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 min-h-screen p-4">
      <h2 className="text-lg font-bold mb-6">MDMS</h2>
      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-700 ${
                isActive ? "bg-gray-300 dark:bg-gray-700 font-semibold" : ""
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default SidebarZone;