import React from "react";

const InternalServer = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
      <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
        500 - Internal Server Error
      </h1>
      <p className="text-gray-600 dark:text-gray-300 text-lg">
        Something went wrong on our end. Please try again later.
      </p>
    </div>
  );
};

export default InternalServer;
