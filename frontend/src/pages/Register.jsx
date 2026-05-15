import React from "react";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#2E026D] via-[#7E22CE] to-[#FF4D8D] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl top-0 left-10"></div>
      <div className="absolute w-80 h-80 bg-purple-500/20 rounded-full blur-3xl bottom-0 right-10"></div>

      <div className="w-[90%] max-w-6xl bg-white/5 backdrop-blur-lg rounded-3xl shadow-2xl flex overflow-hidden border border-white/10">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center w-1/2 p-16 text-white">
          <h1 className="text-6xl font-bold mb-6">
            AI Forecast
          </h1>

          <p className="text-lg text-gray-100 mb-10 leading-8">
            Create your account and unlock powerful AI-driven business
            forecasting.
          </p>

          <div className="space-y-5">

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Intelligent Analytics
                </h3>
                <p className="text-gray-200 text-sm">
                  Understand market demand trends.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Machine Learning Forecasting
                </h3>
                <p className="text-gray-200 text-sm">
                  AI-powered prediction engine.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Secure Architecture
                </h3>
                <p className="text-gray-200 text-sm">
                  Modern scalable cloud-ready backend.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-10">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

            <h2 className="text-4xl font-bold text-gray-800 mb-2">
              Create Account
            </h2>

            <p className="text-gray-500 mb-8">
              Start using AI forecasting today
            </p>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Enter full name"
                className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <input
                type="email"
                placeholder="Enter email"
                className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <input
                type="password"
                placeholder="Enter password"
                className="w-full p-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-4 rounded-xl font-semibold hover:scale-105 transition duration-300"
              >
                Register
              </button>
            </form>

            <p className="text-center text-gray-500 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-pink-600 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;