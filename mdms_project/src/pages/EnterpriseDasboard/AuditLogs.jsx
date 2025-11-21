import React, { useState } from "react";
import {
  MoreVertical,
  Eye,
  Edit,
  Trash,
  Search,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";

const AuditLogs = () => {
  const [openAction, setOpenAction] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");

  const logs = [
    { id: 123, timestamp: "2025-10-07T07:15:13Z", user: "abc", resource: "Meter", status: "Active" },
    { id: 123, timestamp: "2025-10-07T07:15:13Z", user: "abc", resource: "Zone", status: "Active" },
    { id: 123, timestamp: "2025-10-07T07:15:13Z", user: "abc", resource: "User", status: "Active" },
    { id: 124, timestamp: "2025-10-07T07:15:13Z", user: "xyz", resource: "meter", status: "Active" },
    { id: 124, timestamp: "2025-10-07T07:15:13Z", user: "xyz", resource: "zone", status: "De-Activated" },
    { id: 124, timestamp: "2025-10-07T07:15:13Z", user: "xyz", resource: "user", status: "De-Activated" },
  ];

  const filteredLogs = logs.filter(
    (log) =>
      (statusFilter === "All" || log.status === statusFilter) &&
      (log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.resource.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 p-6 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <section>
        <h1 className="text-2xl font-semibold">Audit Logs</h1>
        <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
          Track user actions, resource updates, and status changes.
        </p>
      </section>

      {/* Filters & Search */}
      <section className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div className="flex flex-wrap gap-3 items-center">
            <select
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md text-sm focus:ring-1 focus:ring-blue-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Active">Active</option>
              <option value="De-Activated">De-Activated</option>
            </select>

            <div className="relative">
              <Search size={16} className="absolute left-2 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by user or resource..."
                className="pl-8 pr-3 py-2 w-64 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md text-sm focus:ring-1 focus:ring-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm hover:bg-blue-600 hover:text-white transition">
              <Download size={14} /> Export CSV
            </button>
            <button className="flex items-center gap-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm hover:bg-blue-600 hover:text-white transition">
              <Download size={14} /> Export PDF
            </button>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
              <tr>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">ID</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Timestamp</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">User</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Resource</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Status</th>
                <th className="p-3 text-left font-medium border-b border-gray-300 dark:border-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{log.id}</td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{log.user}</td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600">{log.resource}</td>
                  <td
                    className={`p-3 border-b border-gray-200 dark:border-gray-600 font-medium ${
                      log.status === "Active" ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {log.status}
                  </td>
                  <td className="p-3 border-b border-gray-200 dark:border-gray-600 relative">
                    <button
                      onClick={() =>
                        setOpenAction(openAction === log.id ? null : log.id)
                      }
                      className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition"
                    >
                      <MoreVertical className="h-4 w-4 text-gray-500 dark:text-gray-300" />
                    </button>

                    {openAction === log.id && (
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
          <ChevronLeft size={14} /> Previous
        </button>
        <span className="px-3 py-1 bg-blue-600 text-white rounded-md">1</span>
        <button className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400">
          Next <ChevronRight size={14} />
        </button>
      </section>
    </div>
  );
};

export default AuditLogs;
