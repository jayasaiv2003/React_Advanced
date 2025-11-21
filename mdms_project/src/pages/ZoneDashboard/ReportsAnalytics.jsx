import React, { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { saveAs } from "file-saver";

const ReportsAnalytics = () => {
  const [selectedZone, setSelectedZone] = useState("abc");
  const [year, setYear] = useState(2025);
  const [search, setSearch] = useState("");

  const trendData = [
    { name: "Jan", usage: 400 },
    { name: "Feb", usage: 200 },
    { name: "Mar", usage: 350 },
    { name: "Apr", usage: 420 },
    { name: "May", usage: 380 },
    { name: "Jun", usage: 310 },
  ];

  const zoneData = [
    { zone: "Mangalore", consumption: 80 },
    { zone: "Bejai", consumption: 20 },
    { zone: "Pumpwell", consumption: 90 },
    { zone: "PVS", consumption: 50 },
    { zone: "Kottara", consumption: 70 },
  ];

  const reports = [
    {
      id: 1,
      meterId: 133,
      date: "2025-10-07T09:15:12Z",
      user: "abc",
      consumption: "244 kWh",
      status: "Active",
    },
    {
      id: 2,
      meterId: 124,
      date: "2025-10-07T09:15:12Z",
      user: "xyz",
      consumption: "184 kWh",
      status: "De-Activated",
    },
  ];

  const exportCSV = () => {
    const csvData = reports
      .map((r) => `${r.meterId},${r.date},${r.user},${r.consumption},${r.status}`)
      .join("\n");
    const blob = new Blob(
      [`Meter ID,Date,User,Consumption,Status\n${csvData}`],
      { type: "text/csv;charset=utf-8" }
    );
    saveAs(blob, "reports.csv");
  };

  const exportPDF = () => {
    alert("PDF export will be added later.");
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 space-y-8 text-gray-900 dark:text-gray-100 transition-colors">
      <h2 className="text-xl font-semibold mb-4">Reports and Analytics</h2>

      {/* 📈 Trend Chart */}
      <div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Trend of energy usage over time.
        </p>
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  color: "#f9fafb",
                }}
              />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#a78bfa"
                strokeWidth={2}
                dot={{ fill: "#c084fc" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 📊 Zone Comparison */}
      <div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          Compare zone consumption
        </p>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center border rounded-md px-2 bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
            <span className="px-2 text-gray-700 dark:text-gray-200">Zone</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="abc"
              className="bg-transparent px-2 py-1 focus:outline-none w-24 text-gray-800 dark:text-gray-100"
            />
            {search && (
              <button onClick={() => setSearch("")}>
                <X size={14} className="text-gray-500 dark:text-gray-400" />
              </button>
            )}
            <Search size={16} className="ml-2 text-gray-500 dark:text-gray-400" />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setYear(year - 1)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-gray-800 dark:text-gray-100">{year}</span>
            <button
              onClick={() => setYear(year + 1)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={zoneData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="zone" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "none",
                  color: "#f9fafb",
                }}
              />
              <Bar
                dataKey="consumption"
                fill="#c084fc"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 📋 Reports Table */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold">Reports</h3>
          <div className="flex gap-2">
            <button
              onClick={exportCSV}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Export CSV
            </button>
            <button
              onClick={exportPDF}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Export PDF
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 dark:border-gray-700 rounded-md text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
              <tr>
                <th className="px-4 py-2 text-left">Meter ID</th>
                <th className="px-4 py-2 text-left">Date</th>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Consumption</th>
                <th className="px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr
                  key={r.id}
                  className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className="px-4 py-2">{r.meterId}</td>
                  <td className="px-4 py-2 text-gray-700 dark:text-gray-300">
                    {r.date}
                  </td>
                  <td className="px-4 py-2">{r.user}</td>
                  <td className="px-4 py-2">{r.consumption}</td>
                  <td
                    className={`px-4 py-2 font-medium ${
                      r.status === "Active"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6 text-gray-700 dark:text-gray-300">
          <div className="flex items-center space-x-2">
            <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              ← Previous
            </button>
            <button className="px-3 py-1 rounded bg-blue-600 text-white">
              1
            </button>
            <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              2
            </button>
            <span>…</span>
            <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              68
            </button>
            <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalytics;
