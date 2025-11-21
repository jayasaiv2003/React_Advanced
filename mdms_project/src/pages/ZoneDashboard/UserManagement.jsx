import React, { useState } from "react";
import {
  MoreVertical,
  Edit2,
  Zap,
  RotateCw,
  UserPlus,
  Search,
  ChevronDown,
  X,
} from "lucide-react";

const UserManagement = () => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [search, setSearch] = useState("");

  const users = [
    {
      id: 1,
      name: "abc",
      email: "abc@gmail.com",
      role: "Role 1",
      zone: "Mangalore",
      status: "Active",
    },
    {
      id: 2,
      name: "xyz",
      email: "xyz@gmail.com",
      role: "Role 2",
      zone: "Bajpe",
      status: "De-Activated",
    },
    {
      id: 3,
      name: "def",
      email: "def@gmail.com",
      role: "Role 3",
      zone: "Surathkal",
      status: "Active",
    },
  ];

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleMenuToggle = (id) => {
    setActiveMenu(activeMenu === id ? null : id);
  };

  const handleAction = (action, userId) => {
    alert(`${action} clicked for user ${userId}`);
    setActiveMenu(null);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 transition-colors duration-300 text-gray-800 dark:text-gray-100">
      <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
        User Management
      </h2>

      {/* Filter & Search */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center border rounded-md px-2 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <button className="flex items-center gap-1 px-2 py-1 text-gray-700 dark:text-gray-200">
            Name <ChevronDown size={14} />
          </button>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search user..."
            className="bg-transparent px-2 py-1 focus:outline-none w-48 text-gray-800 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />
          {search && (
            <button onClick={() => setSearch("")}>
              <X size={14} className="text-gray-500 dark:text-gray-400" />
            </button>
          )}
          <Search size={16} className="ml-2 text-gray-500 dark:text-gray-400" />
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="flex items-center gap-2 bg-gray-200 dark:bg-gray-800 px-3 py-2 rounded-md text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          <UserPlus size={16} /> Invite User
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto relative rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              {["ID", "Name", "Email", "Role", "Zone", "Status", "More Actions"].map(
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
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors relative"
              >
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                  {user.id}
                </td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                  {user.name}
                </td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                  {user.email}
                </td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                  {user.role}
                </td>
                <td className="px-4 py-2 text-gray-800 dark:text-gray-100">
                  {user.zone}
                </td>
                <td
                  className={`px-4 py-2 font-medium ${
                    user.status === "Active"
                      ? "text-green-700 dark:text-green-400"
                      : "text-red-700 dark:text-red-400"
                  }`}
                >
                  {user.status}
                </td>
                <td className="px-4 py-2 text-right relative">
                  <button
                    className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    onClick={() => handleMenuToggle(user.id)}
                  >
                    <MoreVertical
                      size={18}
                      className="text-gray-700 dark:text-gray-200"
                    />
                  </button>

                  {activeMenu === user.id && (
                    <div className="absolute right-10 mt-1 w-40 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg rounded-md z-10">
                      {[
                        { label: "Edit", icon: <Edit2 size={14} className="mr-2" /> },
                        {
                          label: "Activate",
                          icon: <Zap size={14} className="mr-2" />,
                        },
                        {
                          label: "Reset Password",
                          icon: <RotateCw size={14} className="mr-2" />,
                        },
                      ].map(({ label, icon }) => (
                        <button
                          key={label}
                          onClick={() => handleAction(label, user.id)}
                          className="flex items-center w-full px-3 py-2 text-left text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                        >
                          {icon}
                          {label}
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

      {/* Invite User Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-96 shadow-lg relative">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Invite User
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              This is a dialogue for inviting a user.
            </p>

            <form className="space-y-3">
              {["Email", "Role", "Zone"].map((label, idx) => (
                <div key={idx}>
                  <label className="text-sm text-gray-700 dark:text-gray-300">
                    {label}
                  </label>
                  <input
                    type={label === "Email" ? "email" : "text"}
                    placeholder={
                      label === "Email"
                        ? "user@gmail.com"
                        : label === "Role"
                        ? "Role"
                        : "Mangalore"
                    }
                    className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none"
                  />
                </div>
              ))}

              <button
                type="button"
                className="w-full mt-3 bg-gray-900 dark:bg-gray-100 dark:text-black text-white py-2 rounded-md hover:bg-gray-700 dark:hover:bg-gray-300 flex items-center justify-center gap-2 transition"
              >
                <UserPlus size={16} /> Invite User
              </button>
            </form>

            <button
              onClick={() => setShowInviteModal(false)}
              className="absolute top-4 right-4 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
