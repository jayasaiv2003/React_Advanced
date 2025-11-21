import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const ZoneDashboard = () => {
  // Sample static data for now
  const weeklyData = [
    { name: "Mon", usage: 420 },
    { name: "Tue", usage: 610 },
    { name: "Wed", usage: 480 },
    { name: "Thu", usage: 720 },
    { name: "Fri", usage: 680 },
    { name: "Sat", usage: 820 },
    { name: "Sun", usage: 560 },
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Zone Dashboard
        </h1>
        <div className="space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
            Add Meter
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition">
            Generate Report
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: "Active Meters",
            value: "1,245",
            border: "border-blue-600",
          },
          {
            title: "Active Usage",
            value: "12,380 kWh",
            border: "border-green-600",
          },
          {
            title: "Pending Alerts",
            value: "8",
            border: "border-yellow-500",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow p-5 border-l-4 ${card.border}`}
          >
            <h3 className="text-gray-600 dark:text-gray-400">{card.title}</h3>
            <p className="text-3xl font-semibold mt-2 text-gray-900 dark:text-white">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-5 border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Analytics Overview
          </h2>
          <div className="space-x-2">
            <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-blue-600 hover:text-white transition">
              Week
            </button>
            <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-blue-600 hover:text-white transition">
              Month
            </button>
          </div>
        </div>

        <div className="w-full h-64">
          <ResponsiveContainer>
            <LineChart data={weeklyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#4b5563" // mid-gray visible in both themes
              />
              <XAxis
                dataKey="name"
                stroke="#9ca3af" // lighter gray for both themes
              />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ZoneDashboard;
