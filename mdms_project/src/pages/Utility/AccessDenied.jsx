import React from "react";

const AccessDenied = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-50 dark:bg-gray-900">
      <h1 className="text-5xl font-bold text-red-600 dark:text-red-400 mb-4">
        Access Denied
      </h1>
      <p className="text-gray-700 dark:text-gray-300 text-lg">
        You don’t have permission to view this page.
      </p>
    </div>
  );
};

export default AccessDenied;
