import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-12 h-12 border-4 border-gray-300 border-t-gray-800 dark:border-gray-700 dark:border-t-white rounded-full animate-spin mb-6"></div>
      <h1 className="text-3xl font-semibold text-gray-800 dark:text-white">
        Loading...
      </h1>
    </div>
  );
};

export default Loading;
