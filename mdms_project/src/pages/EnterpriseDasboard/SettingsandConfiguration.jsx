import React, { useState } from "react";

const SettingsAndConfiguration = () => {
  const [activeTab, setActiveTab] = useState("settings");

  // Settings state
  const [settings, setSettings] = useState({
    dataRetention: 30,
    autoLogout: 30,
    auditRetention: 30,
    timezone: "UTC+0",
    currency: "INR",
    language: "English",
  });

  // Notification state
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });

  const handleSettingsChange = (e) => {
    const { name, value } = e.target;
    setSettings({ ...settings, [name]: value });
  };

  const handleToggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    alert("✅ Settings saved successfully!");
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-all duration-300">
      {/* Page Header */}
      <h1 className="text-lg font-semibold mb-2">
        Settings and Configuration
      </h1>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Manage organization-wide configurations and integrations
      </p>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 text-sm mb-6">
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-4 py-2 ${
            activeTab === "settings"
              ? "border-b-2 border-purple-500 text-purple-600 dark:text-purple-400 font-medium"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          Settings
        </button>
        <button
          onClick={() => setActiveTab("notification")}
          className={`px-4 py-2 ${
            activeTab === "notification"
              ? "border-b-2 border-purple-500 text-purple-600 dark:text-purple-400 font-medium"
              : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          Notification
        </button>
      </div>

      {/* SETTINGS TAB */}
      {activeTab === "settings" && (
        <div className="space-y-8">
          {/* Policies Section */}
          <div>
            <h2 className="text-sm font-semibold mb-1 text-gray-800 dark:text-gray-200">
              Policies & Rules :
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Define enterprise-wide operational constraints and retention policies.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Data Retention Period (in days)
                </label>
                <input
                  type="number"
                  name="dataRetention"
                  value={settings.dataRetention}
                  onChange={handleSettingsChange}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Auto Logout Timer (minutes)
                </label>
                <input
                  type="number"
                  name="autoLogout"
                  value={settings.autoLogout}
                  onChange={handleSettingsChange}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="mt-4 sm:w-1/2">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                Audit Log Retention (in days)
              </label>
              <input
                type="number"
                name="auditRetention"
                value={settings.auditRetention}
                onChange={handleSettingsChange}
                className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Localization Section */}
          <div>
            <h2 className="text-sm font-semibold mb-1 text-gray-800 dark:text-gray-200">
              Localization :
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              Set the enterprise’s regional preferences and user experience defaults.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Timezone
                </label>
                <select
                  name="timezone"
                  value={settings.timezone}
                  onChange={handleSettingsChange}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
                >
                  <option>UTC+0</option>
                  <option>UTC+5:30 (IST)</option>
                  <option>UTC+1</option>
                  <option>UTC-5 (EST)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Default Language
                </label>
                <select
                  name="language"
                  value={settings.language}
                  onChange={handleSettingsChange}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
                >
                  <option>English</option>
                  <option>French</option>
                  <option>Spanish</option>
                  <option>Hindi</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  Currency Format
                </label>
                <select
                  name="currency"
                  value={settings.currency}
                  onChange={handleSettingsChange}
                  className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-md p-2 mt-1 text-sm focus:ring-1 focus:ring-purple-500"
                >
                  <option>INR</option>
                  <option>USD</option>
                  <option>EUR</option>
                  <option>JPY</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="bg-black text-white dark:bg-purple-600 dark:hover:bg-purple-700 px-6 py-2 rounded-full text-sm hover:bg-gray-800 mt-4 transition"
          >
            Save the changes
          </button>
        </div>
      )}

      {/* NOTIFICATION TAB */}
      {activeTab === "notification" && (
        <div className="space-y-6">
          {["email", "sms", "push"].map((key) => (
            <div
              key={key}
              className="flex items-center justify-between max-w-xs border-b border-gray-200 dark:border-gray-700 pb-3"
            >
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                {key}
              </span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[key]}
                  onChange={() => handleToggle(key)}
                  className="sr-only"
                />
                <div
                  className={`w-10 h-5 rounded-full transition ${
                    notifications[key]
                      ? "bg-purple-600"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                >
                  <div
                    className={`h-4 w-4 bg-white rounded-full shadow transform transition ${
                      notifications[key] ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  ></div>
                </div>
              </label>
            </div>
          ))}

          <button
            onClick={handleSave}
            className="bg-black text-white dark:bg-purple-600 dark:hover:bg-purple-700 px-6 py-2 rounded-full text-sm hover:bg-gray-800 mt-6 transition"
          >
            Save and continue
          </button>
        </div>
      )}
    </div>
  );
};

export default SettingsAndConfiguration;
