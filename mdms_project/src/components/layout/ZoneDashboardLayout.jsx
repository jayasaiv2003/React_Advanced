// src/layout/DashboardLayout.jsx

import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import SidebarZone from "./Sidebar/SidebarZone";

const ZoneDashboardLayout= () => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <SidebarZone/>
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet /> {/* Renders Dashboard, Bills, etc. */}
        </main>
      </div>
    </div>
  );
};

export default ZoneDashboardLayout;