import React from "react";
import { Bell } from "lucide-react";

const AlertsAndNotifications = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl">
      
      {/* Left side - Notification list */}
      <div className="space-y-4">
        {/* 1st notification */}
        <div className="flex items-start justify-between p-4 bg-white dark:bg-gray-800 border rounded-lg shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full">
              <Bell className="text-gray-600 dark:text-gray-300" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                Meter Reading Delay
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your meter reading for this month is delayed.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            05 May 2025
          </p>
        </div>

        {/* 2nd notification */}
        <div className="flex items-start justify-between p-4 bg-white dark:bg-gray-800 border rounded-lg shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full">
              <Bell className="text-gray-600 dark:text-gray-300" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                Upcoming Bill Generation
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Bills will be generated on 1st of this month.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            03 May 2025
          </p>
        </div>

        {/* 3rd notification */}
        <div className="flex items-start justify-between p-4 bg-white dark:bg-gray-800 border rounded-lg shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full">
              <Bell className="text-gray-600 dark:text-gray-300" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">
                Power Maintenance Alert
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Scheduled maintenance tomorrow 10 AM - 12 PM.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            01 May 2025
          </p>
        </div>
      </div>

      {/* Right side - Static detail panel */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            Meter Reading Delay
          </h3>
          <div className="text-sm text-gray-500 dark:text-gray-400 text-right">
            <p>05 May 2025</p>
            <p>06:15 PM</p>
          </div>
        </div>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Lorem Ipsum is dummy text of the printing and typesetting industry. 
          It has been the industry's standard dummy text since the 1500s. 
          This text is just placeholder content to simulate how a notification 
          detail might appear.
        </p>
      </div>
    </div>
  );
};

export default AlertsAndNotifications;
