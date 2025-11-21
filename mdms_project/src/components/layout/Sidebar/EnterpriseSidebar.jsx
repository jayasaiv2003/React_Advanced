import React from "react";
import { NavLink } from "react-router-dom";

const SidebarMain = () => {
  const menu = [
    { path: "/Enterprise", label: "Dashboard" },
    { path: "/Enterprise/zones", label: "Zone Management" },
    { path: "/Enterprise/meters", label: "Meter Management" },
    { path: "/Enterprise/users", label: "User & Role Management" },
    { path: "/Enterprise/audit-logs", label: "Audit Logs" },
    { path: "/Enterprise/settings", label: "Settings & Configuration" },
  ];

  return (
    <aside className="w-64 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 min-h-screen p-4">
      {/* App Name */}
      <h2 className="text-lg font-bold mb-6">MDMS Admin</h2>

      {/* Navigation Menu */}
      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-700 transition ${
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

export default SidebarMain;
