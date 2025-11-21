import React, { useState } from "react";
import { MoreVertical, Eye, Edit2, Zap } from "lucide-react";

const MeterManagement = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const meters = [
    {
      id: 123,
      zone: "Mangalore",
      owner: "abc",
      status: "Active",
      lastReading: "2025-10-07T07:15:13Z",
    },
    {
      id: 124,
      zone: "Bajpe",
      owner: "xyz",
      status: "De-Activated",
      lastReading: "2025-10-07T07:15:13Z",
    },
    {
      id: 125,
      zone: "Bajpe",
      owner: "xyz",
      status: "Active",
      lastReading: "2025-10-07T07:15:13Z",
    },
  ];

  const handleMenuToggle = (id) => {
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleAction = (action, meterId) => {
    alert(`${action} clicked for meter ${meterId}`);
    setActiveMenu(null);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
        Meter Management
      </h2>

      {/* Table */}
      <div className="overflow-x-auto relative rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              {["Meter ID", "Zone", "Owner", "Status", "Last Reading", "More Actions"].map(
                (heading) => (
                  <th
                    key={heading}
                    className="px-4 py-2 text-left font-medium text-gray-800 dark:text-gray-200"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {meters.map((meter) => (
              <tr
                key={meter.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors relative"
              >
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{meter.id}</td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{meter.zone}</td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">{meter.owner}</td>
                <td
                  className={`px-4 py-2 font-medium ${
                    meter.status === "Active"
                      ? "text-green-700 dark:text-green-400"
                      : "text-red-700 dark:text-red-400"
                  }`}
                >
                  {meter.status}
                </td>
                <td className="px-4 py-2 text-gray-700 dark:text-gray-300">
                  {new Date(meter.lastReading).toLocaleString()}
                </td>
                <td className="px-4 py-2 text-right relative">
                  <button
                    className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    onClick={() => handleMenuToggle(meter.id)}
                  >
                    <MoreVertical size={18} className="text-gray-700 dark:text-gray-200" />
                  </button>

                  {/* Actions Menu */}
                  {activeMenu === meter.id && (
                    <div className="absolute right-10 mt-1 w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-md z-10">
                      {[
                        { label: "View", icon: <Eye size={14} className="mr-2" /> },
                        { label: "Edit", icon: <Edit2 size={14} className="mr-2" /> },
                        { label: "Activate", icon: <Zap size={14} className="mr-2" /> },
                      ].map(({ label, icon }) => (
                        <button
                          key={label}
                          onClick={() => handleAction(label, meter.id)}
                          className="flex items-center w-full px-3 py-2 text-left text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                        >
                          {icon} {label}
                        </button>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6 text-sm text-gray-800 dark:text-gray-200">
        <div className="flex items-center space-x-2">
          <button className="px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            ← Previous
          </button>
          <button className="px-3 py-1 rounded bg-blue-600 text-white">1</button>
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

      {/* Bulk Operations */}
      <div className="flex flex-wrap gap-4 mt-6">
        <button className="border border-gray-300 dark:border-gray-700 rounded-md px-4 py-2 flex items-center gap-2 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          ⬇️ Import CSV
        </button>
        <button className="border border-gray-300 dark:border-gray-700 rounded-md px-4 py-2 flex items-center gap-2 text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          ⬆️ Export CSV
        </button>
        <button className="border border-gray-300 dark:border-gray-700 rounded-md px-4 py-2 flex items-center gap-2 text-red-700 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition">
          ⚡ De-Activate meters
        </button>
      </div>
    </div>
  );
};

export default MeterManagement;
