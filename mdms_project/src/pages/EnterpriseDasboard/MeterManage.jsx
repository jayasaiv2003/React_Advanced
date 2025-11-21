import React, { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { MoreVertical, Search, X, Eye, Edit, Trash } from "lucide-react";

const MeterManage = () => {
  // Mock data
  const zones = [
    "Mangalore",
    "Kotekar",
    "Pumpwell",
    "Deralakatte",
    "Padil",
    "Udupi",
    "Bantwal",
    "Surathkal",
  ];
  const owners = ["abc", "abcd", "abid", "abd", "abdv"];

  const [selectedZone, setSelectedZone] = useState("Mangalore");
  const [selectedOwner, setSelectedOwner] = useState("abc");
  const [searchZone, setSearchZone] = useState("");
  const [searchOwner, setSearchOwner] = useState("");
  const [openAction, setOpenAction] = useState(null);

  const meterData = [
    {
      id: 123,
      zone: "Mangalore",
      owner: "abc",
      status: "Active",
      reading: "2025-10-07T07:15:13Z",
    },
    {
      id: 124,
      zone: "Mangalore",
      owner: "xyz",
      status: "De-Activated",
      reading: "2025-10-07T07:15:13Z",
    },
    {
      id: 125,
      zone: "Mangalore",
      owner: "abc",
      status: "Active",
      reading: "2025-10-07T07:15:13Z",
    },
  ];

  const chartData = [
    { name: "Mangalore", usage: 55 },
    { name: "Kotekar", usage: 80 },
    { name: "Pumpwell", usage: 25 },
    { name: "Deralakatte", usage: 20 },
    { name: "Padil", usage: 70 },
    { name: "Udupi", usage: 85 },
    { name: "Bantwal", usage: 90 },
    { name: "Surathkal", usage: 75 },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        Global Meter Management
      </h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Zone Filter */}
        <div className="relative w-64">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-300 block mb-1">
            Zone
          </label>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search zone..."
              value={searchZone}
              onChange={(e) => setSearchZone(e.target.value)}
              className="pl-8 pr-8 py-2 w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
            {selectedZone && (
              <X
                className="absolute right-2 top-2.5 h-4 w-4 text-gray-400 cursor-pointer"
                onClick={() => setSelectedZone("")}
              />
            )}
          </div>
          <div className="mt-1 border dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 shadow-sm max-h-32 overflow-y-auto">
            {zones
              .filter((z) => z.toLowerCase().includes(searchZone.toLowerCase()))
              .map((z) => (
                <div
                  key={z}
                  onClick={() => {
                    setSelectedZone(z);
                    setSearchZone(z);
                  }}
                  className={`px-3 py-1 cursor-pointer hover:bg-purple-50 dark:hover:bg-gray-700 ${
                    selectedZone === z
                      ? "bg-purple-100 dark:bg-gray-700"
                      : "text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {z}
                </div>
              ))}
          </div>
        </div>

        {/* Owner Filter */}
        <div className="relative w-64">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-300 block mb-1">
            Owner
          </label>
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search owner..."
              value={searchOwner}
              onChange={(e) => setSearchOwner(e.target.value)}
              className="pl-8 pr-8 py-2 w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-purple-400"
            />
            {selectedOwner && (
              <X
                className="absolute right-2 top-2.5 h-4 w-4 text-gray-400 cursor-pointer"
                onClick={() => setSelectedOwner("")}
              />
            )}
          </div>
          <div className="mt-1 border dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 shadow-sm max-h-32 overflow-y-auto">
            {owners
              .filter((o) => o.toLowerCase().includes(searchOwner.toLowerCase()))
              .map((o) => (
                <div
                  key={o}
                  onClick={() => {
                    setSelectedOwner(o);
                    setSearchOwner(o);
                  }}
                  className={`px-3 py-1 cursor-pointer hover:bg-purple-50 dark:hover:bg-gray-700 ${
                    selectedOwner === o
                      ? "bg-purple-100 dark:bg-gray-700"
                      : "text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {o}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border dark:border-gray-700 rounded-md">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr className="text-sm text-gray-700 dark:text-gray-200">
              <th className="p-2 text-left border dark:border-gray-700">Meter ID</th>
              <th className="p-2 text-left border dark:border-gray-700">Zone</th>
              <th className="p-2 text-left border dark:border-gray-700">Owner</th>
              <th className="p-2 text-left border dark:border-gray-700">Status</th>
              <th className="p-2 text-left border dark:border-gray-700">Last Reading</th>
              <th className="p-2 text-left border dark:border-gray-700">More Actions</th>
            </tr>
          </thead>
          <tbody>
            {meterData.map((m) => (
              <tr
                key={m.id}
                className="border-t dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                <td className="p-2 border dark:border-gray-700 text-gray-800 dark:text-gray-100">{m.id}</td>
                <td className="p-2 border dark:border-gray-700 text-gray-800 dark:text-gray-100">{m.zone}</td>
                <td className="p-2 border dark:border-gray-700 text-gray-800 dark:text-gray-100">{m.owner}</td>
                <td
                  className={`p-2 border dark:border-gray-700 font-medium ${
                    m.status === "Active"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-500 dark:text-red-400"
                  }`}
                >
                  {m.status}
                </td>
                <td className="p-2 border dark:border-gray-700 text-gray-600 dark:text-gray-300">
                  {m.reading}
                </td>
                <td className="p-2 border dark:border-gray-700 relative">
                  <button
                    onClick={() => setOpenAction(openAction === m.id ? null : m.id)}
                  >
                    <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                  </button>
                  {openAction === m.id && (
                    <div className="absolute right-0 mt-1 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md shadow-lg text-sm z-10">
                      <div className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-2 text-gray-800 dark:text-gray-200">
                        <Eye size={14} /> View
                      </div>
                      <div className="px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-2 text-gray-800 dark:text-gray-200">
                        <Edit size={14} /> Edit
                      </div>
                      <div className="px-3 py-1 hover:bg-red-50 dark:hover:bg-gray-700 text-red-600 dark:text-red-400 cursor-pointer flex items-center gap-2">
                        <Trash size={14} /> Delete
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end text-sm text-gray-600 dark:text-gray-300 items-center gap-3">
        <button className="text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white">
          &lt; Previous
        </button>
        <span className="px-2 py-1 bg-black dark:bg-gray-100 text-white dark:text-black rounded-md">
          1
        </span>
        <button className="text-gray-500 dark:text-gray-300 hover:text-black dark:hover:text-white">
          Next &gt;
        </button>
      </div>

      {/* Chart */}
      <div>
        <h2 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
          Each zone’s trend of energy usage over time.
        </h2>
        <div className="w-full h-72 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#555" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "#ccc" }}
                stroke="#888"
              />
              <YAxis tick={{ fill: "#ccc" }} stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  color: "#fff",
                  borderRadius: "8px",
                  border: "none",
                }}
              />
              <Area
                type="monotone"
                dataKey="usage"
                stroke="#A78BFA"
                fillOpacity={1}
                fill="url(#colorUsage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MeterManage;
