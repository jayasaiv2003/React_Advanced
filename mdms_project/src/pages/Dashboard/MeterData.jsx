import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const MeterData = () => {
  // Mock datasets
  const dataSets = {
    day: [
      { name: "Mon", previous: 250, current: 320 },
      { name: "Tue", previous: 180, current: 210 },
      { name: "Wed", previous: 300, current: 270 },
      { name: "Thu", previous: 220, current: 310 },
      { name: "Fri", previous: 370, current: 340 },
      { name: "Sat", previous: 400, current: 410 },
      { name: "Sun", previous: 280, current: 290 },
    ],
    week: [
      { name: "Week 1", previous: 1200, current: 1320 },
      { name: "Week 2", previous: 1500, current: 1600 },
      { name: "Week 3", previous: 1700, current: 1680 },
      { name: "Week 4", previous: 1400, current: 1550 },
    ],
    month: [
      { name: "Jan", previous: 4200, current: 4600 },
      { name: "Feb", previous: 3900, current: 4100 },
      { name: "Mar", previous: 4800, current: 4700 },
      { name: "Apr", previous: 5100, current: 5200 },
      { name: "May", previous: 4950, current: 5300 },
      { name: "Jun", previous: 5200, current: 5400 },
    ],
  };

  const [range, setRange] = useState("day");

  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Select Date Range
      </h2>

      {/* Toggle Buttons */}
      <div className="flex space-x-2 mb-6">
        {["day", "week", "month"].map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-4 py-2 border rounded-full capitalize ${
              range === r
                ? "bg-purple-600 text-white"
                : "bg-transparent border-gray-400 text-gray-700 dark:text-gray-300"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Line Chart */}
      <div className="h-80 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={dataSets[range]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="previous"
              stroke="#D97706" // orange
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="current"
              stroke="#A855F7" // purple
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-8">
        <table className="min-w-full border border-gray-300 dark:border-gray-700 rounded-md">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Date</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Reading</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Difference</th>
              <th className="px-4 py-2 text-left text-gray-700 dark:text-gray-200">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="px-4 py-2 text-gray-800 dark:text-gray-100">01 Sep 2025</td>
              <td className="px-4 py-2 text-gray-800 dark:text-gray-100">25 kWh</td>
              <td className="px-4 py-2 text-gray-800 dark:text-gray-100">25 kWh</td>
              <td className="px-4 py-2 text-gray-800 dark:text-gray-100">hello world</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MeterData;
