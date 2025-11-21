import React from "react";

const Maintenance = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-yellow-50 dark:bg-gray-900">
      <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
        Under Maintenance
      </h1>
      <p className="text-gray-700 dark:text-gray-300 text-lg">
        We’re currently performing maintenance. Please check back soon.
      </p>
    </div>
  );
};

export default Maintenance;
