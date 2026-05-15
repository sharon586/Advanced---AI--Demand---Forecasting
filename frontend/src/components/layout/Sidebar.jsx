import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-gray-900 border-r border-gray-700 p-6">
      <h2 className="text-xl font-bold text-cyan-400 mb-8">
        Forecast Panel
      </h2>

      <div className="flex flex-col gap-4">
        <Link
          to="/dashboard"
          className="bg-gray-800 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded-lg transition"
        >
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="bg-gray-800 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded-lg transition"
        >
          Upload Dataset
        </Link>

        <Link
          to="/forecast"
          className="bg-gray-800 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded-lg transition"
        >
          Forecast
        </Link>

        <Link
          to="/reports"
          className="bg-gray-800 hover:bg-cyan-500 hover:text-black px-4 py-3 rounded-lg transition"
        >
          Reports
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;