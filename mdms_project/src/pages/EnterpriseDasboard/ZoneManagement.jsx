import React, { useState } from "react";
import { MoreVertical, Plus } from "lucide-react";

const ZoneManagement = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [zones, setZones] = useState([
    { id: 123, name: "Mangalore", admin: "abc", meters: 5, status: "Active" },
    { id: 124, name: "Bajpe", admin: "xyz", meters: 12, status: "De-Activated" },
  ]);

  const [newZone, setNewZone] = useState({
    name: "",
    admin: "",
    location: "",
    description: "",
  });

  const [openAction, setOpenAction] = useState(null);

  const handleAddZone = () => {
    if (!newZone.name || !newZone.admin) return;
    setZones([
      ...zones,
      {
        id: zones.length + 101,
        name: newZone.name,
        admin: newZone.admin,
        meters: 0,
        status: "Active",
      },
    ]);
    setShowDialog(false);
    setNewZone({ name: "", admin: "", location: "", description: "" });
  };

  return (
    <div className="p-6 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          Zone Management
        </h2>
        <button
          onClick={() => setShowDialog(true)}
          className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          <Plus className="w-4 h-4" /> Add Zone
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl shadow-sm">
        <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3">Zone ID</th>
              <th className="px-4 py-3">Zone Name</th>
              <th className="px-4 py-3">Admin Assigned</th>
              <th className="px-4 py-3">Total Meters</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {zones.map((zone) => (
              <tr
                key={zone.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <td className="px-4 py-3">{zone.id}</td>
                <td className="px-4 py-3">{zone.name}</td>
                <td className="px-4 py-3">{zone.admin}</td>
                <td className="px-4 py-3">{zone.meters}</td>
                <td
                  className={`px-4 py-3 font-medium ${
                    zone.status === "Active"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {zone.status}
                </td>
                <td className="px-4 py-3 text-right relative">
                  <button
                    onClick={() =>
                      setOpenAction(openAction === zone.id ? null : zone.id)
                    }
                    className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {/* Actions Dropdown */}
                  {openAction === zone.id && (
                    <div className="absolute right-4 mt-2 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md z-10">
                      <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                        View
                      </button>
                      <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Edit
                      </button>
                      <button className="block w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Dialog - Add Zone */}
      {showDialog && (
        <div className="fixed inset-0 flex justify-end bg-black bg-opacity-40 z-20">
          <div className="bg-white dark:bg-gray-900 w-full sm:w-[400px] h-full shadow-xl p-6 overflow-y-auto text-gray-900 dark:text-gray-100">
            <h3 className="text-lg font-semibold mb-2">Add Zone</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Add a new zone and assign an admin.
            </p>

            <div className="space-y-5">
              {/* Zone Name */}
              <div>
                <label className="text-sm font-medium block mb-1">Zone Name</label>
                <input
                  type="text"
                  placeholder="e.g. Mangalore"
                  value={newZone.name}
                  onChange={(e) =>
                    setNewZone({ ...newZone, name: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>

              {/* Admin */}
              <div>
                <label className="text-sm font-medium block mb-1">Admin</label>
                <select
                  value={newZone.admin}
                  onChange={(e) =>
                    setNewZone({ ...newZone, admin: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                >
                  <option value="">Select Admin</option>
                  <option value="abc">abc</option>
                  <option value="xyz">xyz</option>
                  <option value="axys">axys</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="text-sm font-medium block mb-1">Location</label>
                <input
                  type="text"
                  placeholder="Address or pincode"
                  value={newZone.location}
                  onChange={(e) =>
                    setNewZone({ ...newZone, location: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium block mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="Description here..."
                  value={newZone.description}
                  onChange={(e) =>
                    setNewZone({ ...newZone, description: e.target.value })
                  }
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>

            {/* Buttons */}
            <button
              onClick={handleAddZone}
              className="mt-8 flex items-center justify-center gap-2 bg-black dark:bg-gray-100 text-white dark:text-black rounded-full px-5 py-2 hover:bg-gray-800 dark:hover:bg-gray-300 transition"
            >
              <Plus className="w-4 h-4" /> Add Zone
            </button>

            <button
              onClick={() => setShowDialog(false)}
              className="block mx-auto mt-4 text-gray-600 dark:text-gray-400 text-sm hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ZoneManagement;
