import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-700 px-8 py-4 flex justify-between items-center shadow-lg">
      <div>
        <h1 className="text-2xl font-bold text-cyan-400">
          AI Demand Forecasting
        </h1>
      </div>

      <div className="flex gap-6 text-gray-300 font-medium">
        <Link to="/dashboard" className="hover:text-cyan-400">
          Dashboard
        </Link>

        <Link to="/upload" className="hover:text-cyan-400">
          Upload
        </Link>

        <Link to="/forecast" className="hover:text-cyan-400">
          Forecast
        </Link>

        <Link to="/reports" className="hover:text-cyan-400">
          Reports
        </Link>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;