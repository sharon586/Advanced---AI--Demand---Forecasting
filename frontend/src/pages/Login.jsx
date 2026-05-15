import React from "react";
import { Link } from "react-router-dom";

function Login() {
  const handleLogin = (e) => {
    e.preventDefault();

    
    localStorage.setItem("token", "demo-token");

    
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/10">
        
        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center p-16 text-white">
          <h1 className="text-6xl font-extrabold mb-6 leading-tight">
            AI Forecast
          </h1>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            Intelligent demand forecasting and analytics platform powered by
            machine learning.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Smart Analytics
              </h3>
              <p className="text-gray-400">
                Visualize trends with real-time business insights.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                AI Predictions
              </h3>
              <p className="text-gray-400">
                Accurate ML-based forecasting models.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-2">
                Secure Platform
              </h3>
              <p className="text-gray-400">
                Enterprise-grade authentication & protection.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-l-3xl flex items-center justify-center p-10">
          <div className="w-full max-w-md">
            <h2 className="text-4xl font-bold text-gray-800 mb-3">
              Welcome Back
            </h2>

            <p className="text-gray-500 mb-8">
              Login to continue your forecasting journey
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />

              <input
                type="password"
                placeholder="Enter password"
                className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                required
              />

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-lg transition duration-300"
              >
                Login
              </button>
            </form>

            <p className="text-center text-gray-500 mt-6">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="text-cyan-600 font-semibold hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;