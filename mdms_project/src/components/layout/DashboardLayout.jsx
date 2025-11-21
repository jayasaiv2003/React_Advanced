// src/layout/DashboardLayout.jsx

import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Sidebar/>
      <div className="flex flex-col flex-1">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet /> {/* Renders Dashboard, Bills, etc. */}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
