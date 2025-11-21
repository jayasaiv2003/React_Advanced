import React from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FileText, Activity, Bell, User, ClipboardList } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  // ✅ Sample Data for Chart
  const data = [
    { day: "1 Oct", usage: 450 },
    { day: "2 Oct", usage: 340 },
    { day: "3 Oct", usage: 73 },
    { day: "4 Oct", usage: 230 },
    { day: "5 Oct", usage: 293 },
    { day: "6 Oct", usage: 364 },
    { day: "7 Oct", usage: 222 },
  ];

  // ✅ Quick Actions configuration (with icons + routes)
  const quickActions = [
    { label: "Pay Bill", icon: <FileText size={16} />, path: "/dashboard/bills" },
    {
      label: "View Bill History",
      icon: <ClipboardList size={16} />,
      path: "/dashboard/bills",
    },
    {
      label: "View Detailed Usage",
      icon: <Activity size={16} />,
      path: "/dashboard/meter-data",
    },
    {
      label: "Manage Notifications",
      icon: <Bell size={16} />,
      path: "/dashboard/alerts",
    },
    {
      label: "Profile & Settings",
      icon: <User size={16} />,
      path: "/dashboard/profile",
    },
  ];

  return (
    <div className="space-y-6">
      {/* 🏠 Welcome Section */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Welcome, xyz
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-1">
          As of Oct 5, 2025 <br />
          Zone: Bangalore North
        </p>

        <p className="text-sm text-right text-gray-500 dark:text-gray-400 mt-[-40px]">
          <span className="font-medium">Last synced at 10:45 AM</span>
          <br />
          Data Source: Smart Meter #1023
        </p>
      </section>

      {/* 📊 Info Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: "Current Consumption", value: "256 kWh" },
          { title: "This Month’s Bill", value: "₹1,230 Due on 12 Oct" },
          { title: "Outstanding Balance", value: "₹120 Pending" },
          { title: "Last Payment", value: "Paid ₹1,200 on 10 Sep" },
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex flex-col items-center justify-center text-center">
              <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                {item.value}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* 📈 Chart Section */}
      <section>
        <h3 className="text-md font-medium text-gray-800 dark:text-gray-200 mb-3">
          Electricity Consumption Overview
        </h3>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
              <XAxis dataKey="day" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ⚡ Quick Actions */}
      <section>
        <h3 className="text-md font-medium text-gray-800 dark:text-gray-200 mb-3">
          Quick Actions
        </h3>

        <div className="flex flex-wrap gap-3">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => navigate(action.path)} // ✅ Route navigation
              className="flex items-center gap-2 px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-lg text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-600 hover:text-white transition"
            >
              {action.icon}
              {action.label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
