import React, { useState } from "react";
import {
  MoreVertical,
  Download,
  UserPlus,
  Eye,
  Edit,
  Trash,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const UserRoleManagement = () => {
  const [openAction, setOpenAction] = useState(null);
  const [openInvite, setOpenInvite] = useState(false);

  // 🔹 Sample data
  const users = [
    { id: 123, name: "abc", email: "abc@gmail.com", role: "abcd", status: "Active" },
    { id: 124, name: "xyz", email: "xyz@gmail.com", role: "abcd", status: "De-Activated" },
    { id: 125, name: "pqr", email: "pqr@gmail.com", role: "axys", status: "Active" },
    { id: 126, name: "lmn", email: "lmn@gmail.com", role: "abcd", status: "Active" },
  ];

  const activeCount = users.filter(u => u.status === "Active").length;
  const deactiveCount = users.filter(u => u.status === "De-Activated").length;

  const chartData = [
    { name: "Active", count: activeCount },
    { name: "De-Activated", count: deactiveCount },
  ];

  return (
    <div className="space-y-6 p-6 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <section className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">User & Role Management</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage users, roles, and permissions in your organization.
          </p>
        </div>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm hover:bg-blue-600 hover:text-white transition">
            <Download size={16} /> Export CSV
          </button>
          <button
            onClick={() => setOpenInvite(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm transition"
          >
            <UserPlus size={16} /> Invite User
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
              <tr>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">User ID</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Name</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Email</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Role</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Status</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{u.id}</td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{u.name}</td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{u.email}</td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{u.role}</td>
                  <td
                    className={`p-3 border-b border-gray-200 dark:border-gray-600 font-medium ${
                      u.status === "Active" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {u.status}
                  </td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600 relative">
                    <button
                      onClick={() =>
                        setOpenAction(openAction === u.id ? null : u.id)
                      }
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition"
                    >
                      <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                    </button>

                    {openAction === u.id && (
                      <div className="absolute right-0 mt-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md shadow-lg text-sm z-10 w-32">
                        <div className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer flex items-center gap-2">
                          <Eye size={14} /> View
                        </div>
                        <div className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer flex items-center gap-2">
                          <Edit size={14} /> Edit
                        </div>
                        <div className="px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 cursor-pointer flex items-center gap-2">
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
      </section>

      {/* Pagination */}
      <section className="flex justify-end items-center text-sm text-gray-600 dark:text-gray-300 gap-3">
        <button className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
          &lt; Previous
        </button>
        <span className="px-3 py-1 bg-blue-600 text-white rounded-md">1</span>
        <button className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
          Next &gt;
        </button>
      </section>

      {/* Chart Section */}
      <section className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-md font-medium">User Status Comparison</h2>
          <div className="flex items-center gap-2">
            <button className="border dark:border-gray-600 rounded-md px-2 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-700">
              {"<"}
            </button>
            <span className="text-sm font-medium">2025</span>
            <button className="border dark:border-gray-600 rounded-md px-2 py-1 text-xs hover:bg-gray-100 dark:hover:bg-gray-700">
              {">"}
            </button>
          </div>
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="activeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="deactiveGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
              <XAxis
                dataKey="name"
                tick={{ fill: "#888", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip cursor={{ fill: "transparent" }} />

              <Area
                type="monotone"
                dataKey="count"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#activeGradient)"
                activeDot={{ r: 8 }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#ef4444"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#deactiveGradient)"
                activeDot={{ r: 8 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Invite User Drawer */}
      {openInvite && (
        <div className="fixed top-0 right-0 w-96 h-full bg-white dark:bg-gray-900 shadow-2xl border-l border-gray-200 dark:border-gray-700 p-6 z-50 transition-transform duration-300">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Invite User</h2>
            <X
              onClick={() => setOpenInvite(false)}
              className="h-5 w-5 text-gray-500 dark:text-gray-300 cursor-pointer hover:text-blue-600"
            />
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Send an invitation to add a new user with specific roles and zones.
          </p>

          <form className="space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="user@gmail.com"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Role</label>
              <input
                type="text"
                placeholder="e.g. Admin"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Zone</label>
              <input
                type="text"
                placeholder="e.g. Mangalore"
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <button
              type="button"
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md flex items-center justify-center gap-2 transition"
            >
              <UserPlus size={16} /> Invite User
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default UserRoleManagement;
