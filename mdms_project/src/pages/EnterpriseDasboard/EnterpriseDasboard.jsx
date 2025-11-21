import React from "react";
import { BarChart2, Activity, AlertTriangle } from "lucide-react";

const EnterpriseDashboard = () => {
  const stats = [
    { label: "Total zones", value: 256, icon: <BarChart2 size={20} /> },
    { label: "Total meters", value: 55, icon: <Activity size={20} /> },
    {
      label: "Critical Alerts",
      value: 26,
      icon: <AlertTriangle size={20} className="text-red-500" />,
    },
    { label: "Average Consumption per Zone", value: "26%", icon: <Activity size={20} /> },
  ];

  const alerts = [
    { title: "Alert 1", description: "A dummy or placeholder text commonly used in graphic design." },
    { title: "Alert 2", description: "A dummy or placeholder text commonly used in graphic design." },
    { title: "Alert 3", description: "A dummy or placeholder text commonly used in graphic design." },
    { title: "Alert 4", description: "A dummy or placeholder text commonly used in graphic design." },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
        Enterprise Dashboard
      </h2>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-xl p-5 flex flex-col justify-center items-center text-center"
          >
            <div className="text-gray-700 dark:text-gray-300 mb-2">{item.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {item.value}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Map + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2 bg-black rounded-2xl overflow-hidden relative h-[400px]">
          <iframe
            title="Zone Map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=74.83,12.85,75.02,13.05&layer=mapnik"
            className="w-full h-full opacity-70"
          ></iframe>

          {/* Zone marker */}
          <div className="absolute top-1/3 left-1/3 bg-red-600 rounded-full w-4 h-4 animate-pulse"></div>

          {/* Tooltip */}
          <div className="absolute bottom-4 left-4 bg-white text-sm text-gray-800 rounded-xl shadow-lg p-3">
            <h4 className="font-semibold">Mangalore Zone</h4>
            <p>⚡ 12 meters</p>
            <p>🚨 6 critical alerts</p>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="space-y-4">
          {/* Recent Alerts */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 h-[180px] overflow-y-auto">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
              Recent Alerts
            </h3>
            <div className="space-y-2">
              {alerts.map((a, i) => (
                <div
                  key={i}
                  className="p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                >
                  <p className="font-medium text-gray-700 dark:text-gray-200">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Alert */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="text-red-500" size={20} />
              <h3 className="font-semibold text-gray-800 dark:text-white">Alert 2</h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              A dummy or placeholder text commonly used in graphic design,
              publishing, and web development.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button className="text-gray-500 hover:text-green-500">👍</button>
              <button className="text-gray-500 hover:text-red-500">👎</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseDashboard;
