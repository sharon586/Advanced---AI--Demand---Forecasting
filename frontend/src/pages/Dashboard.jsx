import React from "react";
import { Link } from "react-router-dom";



import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 420000 },
  { month: "Feb", sales: 350000 },
  { month: "Mar", sales: 520000 },
  { month: "Apr", sales: 280000 },
  { month: "May", sales: 610000 },
  { month: "Jun", sales: 480000 },
  { month: "Jul", sales: 720000 },
  { month: "Aug", sales: 650000 },
];

const productData = [
  { name: "Headphones", value: 420 },
  { name: "Mobile", value: 300 },
  { name: "Laptop", value: 210 },
  { name: "Keyboard", value: 180 },
  { name: "Mouse", value: 160 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-[#140F2D] text-white">
      {/* Sidebar */}
      <div className="w-64 bg-[#1B1538] border-r border-[#312B56] p-6">
        <h1 className="text-4xl font-bold mb-10 bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
          AI Forecast
        </h1>

        <div className="space-y-4">
          <Link
            to="/dashboard"
            className="block px-5 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 font-semibold"
          >
            Dashboard
          </Link>

          <Link
            to="/upload"
            className="block px-5 py-4 rounded-xl bg-[#241B4B] hover:bg-[#31265F] transition"
          >
            Upload Dataset
          </Link>

          <Link
            to="/forecast"
            className="block px-5 py-4 rounded-xl bg-[#241B4B] hover:bg-[#31265F] transition"
          >
            Forecast
          </Link>

          <Link
            to="/reports"
            className="block px-5 py-4 rounded-xl bg-[#241B4B] hover:bg-[#31265F] transition"
          >
            Reports
          </Link>

          <Link
            to="/settings"
            className="block px-5 py-4 rounded-xl bg-[#241B4B] hover:bg-[#31265F] transition"
          >
            Settings
          </Link>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 p-10 overflow-y-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-6xl font-bold mb-2">Dashboard</h1>

          <p className="text-gray-300 text-xl">
            Welcome back to your AI forecasting workspace
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-6 mb-10">
          <div className="rounded-3xl p-8 bg-gradient-to-r from-violet-500 to-fuchsia-500">
            <p className="text-2xl mb-4">Total Sales</p>

            <h2 className="text-6xl font-bold">₹ 2.3Cr</h2>
          </div>

          <div className="rounded-3xl p-8 bg-[#211A45] border border-[#39306A]">
            <p className="text-2xl mb-4">Forecast Accuracy</p>

            <h2 className="text-6xl font-bold text-pink-400">96%</h2>
          </div>

          <div className="rounded-3xl p-8 bg-[#211A45] border border-[#39306A]">
            <p className="text-2xl mb-4">Products</p>

            <h2 className="text-6xl font-bold text-violet-400">24</h2>
          </div>

          <div className="rounded-3xl p-8 bg-gradient-to-r from-indigo-500 to-blue-500">
            <p className="text-2xl mb-4">Revenue Growth</p>

            <h2 className="text-6xl font-bold">+32%</h2>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          {/* Monthly Sales */}
          <div className="bg-[#211A45] rounded-3xl p-8 border border-[#39306A]">
            <h2 className="text-4xl font-bold mb-8">
              Monthly Sales Trends
            </h2>

            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#39306A" />

                <XAxis dataKey="month" stroke="#E2E8F0" />

                <YAxis stroke="#E2E8F0" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#C084FC"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Products */}
          <div className="bg-[#211A45] rounded-3xl p-8 border border-[#39306A]">
            <h2 className="text-4xl font-bold mb-8">Top Products</h2>

            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={productData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#39306A" />

                <XAxis dataKey="name" stroke="#E2E8F0" />

                <YAxis stroke="#E2E8F0" />

                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#EC4899"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Forecast Graph */}
        <div className="bg-[#211A45] rounded-3xl p-8 border border-[#39306A]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl font-bold">
                AI Forecast Prediction
              </h2>

              <p className="text-gray-400 mt-2">
                Machine learning future demand analysis
              </p>
            </div>

            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 font-semibold">
              Export Report
            </button>
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#39306A" />

              <XAxis dataKey="month" stroke="#E2E8F0" />

              <YAxis stroke="#E2E8F0" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#60A5FA"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}