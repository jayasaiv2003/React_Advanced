import React, { useState } from "react";

const ZoneSettingsNotifications = () => {
  const [activeTab, setActiveTab] = useState("settings");

  // Settings State
  const [highThreshold, setHighThreshold] = useState(500);
  const [lowThreshold, setLowThreshold] = useState(100);
  const [abnormalFreq, setAbnormalFreq] = useState(5);
  const [inactiveDuration, setInactiveDuration] = useState("Sunday");

  // Notifications State
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(true);

  const handleSave = () => {
    if (activeTab === "settings") {
      console.log("Settings saved:", {
        highThreshold,
        lowThreshold,
        abnormalFreq,
        inactiveDuration,
      });
    } else {
      console.log("Notifications saved:", {
        emailEnabled,
        smsEnabled,
        pushEnabled,
      });
    }
    alert("Saved successfully!");
  };

  return (
    <div className="p-6 text-gray-800 dark:text-gray-100">
      <h2 className="text-lg font-semibold">Settings & Notifications</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Manage your zone-level alert rules and communication preferences.
      </p>

      {/* Tabs */}
      <div className="flex border-b border-gray-300 dark:border-gray-700 mb-6">
        <button
          className={`px-4 py-2 font-medium transition ${
            activeTab === "settings"
              ? "border-b-2 border-purple-500 text-purple-600 dark:text-purple-400"
              : "text-gray-600 dark:text-gray-400 hover:text-purple-500"
          }`}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
        <button
          className={`px-4 py-2 font-medium transition ${
            activeTab === "notifications"
              ? "border-b-2 border-purple-500 text-purple-600 dark:text-purple-400"
              : "text-gray-600 dark:text-gray-400 hover:text-purple-500"
          }`}
          onClick={() => setActiveTab("notifications")}
        >
          Notifications
        </button>
      </div>

      {/* SETTINGS TAB */}
      {activeTab === "settings" && (
        <div className="space-y-6">
          {/* High Consumption Threshold */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4">
            <label className="block font-medium mb-2">
              High Consumption Threshold (kWh)
            </label>
            <input
              type="range"
              min="0"
              max="1000"
              value={highThreshold}
              onChange={(e) => setHighThreshold(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {highThreshold} kWh
            </p>
          </div>

          {/* Low Consumption Threshold */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4">
            <label className="block font-medium mb-2">
              Low Consumption Threshold (kWh)
            </label>
            <input
              type="range"
              min="0"
              max="1000"
              value={lowThreshold}
              onChange={(e) => setLowThreshold(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {lowThreshold} kWh
            </p>
          </div>

          {/* Abnormal Reading Frequency */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4">
            <label className="block font-medium mb-2">
              Abnormal Reading Frequency (hours)
            </label>
            <input
              type="range"
              min="0"
              max="10"
              value={abnormalFreq}
              onChange={(e) => setAbnormalFreq(Number(e.target.value))}
              className="w-full accent-purple-500"
            />
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {abnormalFreq} hours
            </p>
          </div>

          {/* Inactive Meters Duration */}
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4">
            <label className="block font-medium mb-2">
              Inactive Meters Duration (days)
            </label>
            <select
              value={inactiveDuration}
              onChange={(e) => setInactiveDuration(e.target.value)}
              className="w-full p-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
            >
              <option>Sunday</option>
              <option>Monday</option>
              <option>Tuesday</option>
              <option>Wednesday</option>
              <option>Thursday</option>
              <option>Friday</option>
              <option>Saturday</option>
            </select>
          </div>

          {/* Save button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition"
            >
              Save and continue
            </button>
          </div>
        </div>
      )}

      {/* NOTIFICATION TAB */}
      {activeTab === "notifications" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4 flex justify-between items-center">
            <span className="text-gray-800 dark:text-gray-100">Email</span>
            <input
              type="checkbox"
              checked={emailEnabled}
              onChange={() => setEmailEnabled(!emailEnabled)}
              className="accent-purple-500 h-5 w-5"
            />
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4 flex justify-between items-center">
            <span className="text-gray-800 dark:text-gray-100">SMS</span>
            <input
              type="checkbox"
              checked={smsEnabled}
              onChange={() => setSmsEnabled(!smsEnabled)}
              className="accent-purple-500 h-5 w-5"
            />
          </div> 
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4 flex justify-between items-center">
            <span className="text-gray-800 dark:text-gray-100">Push</span>
            <input
              type="checkbox"
              checked={pushEnabled}
              onChange={() => setPushEnabled(!pushEnabled)}
              className="accent-purple-500 h-5 w-5"
            />
          </div>

          <div className="flex justify-center pt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition"
            >
              Save and continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ZoneSettingsNotifications;
