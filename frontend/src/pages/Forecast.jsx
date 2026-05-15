import React from "react";
import "../styles/forecast.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const forecastData = [
  { month: "Sep", demand: 42000 },
  { month: "Oct", demand: 48000 },
  { month: "Nov", demand: 53000 },
  { month: "Dec", demand: 61000 },
  { month: "Jan", demand: 70000 },
  { month: "Feb", demand: 77000 },
];

const categoryData = [
  { category: "Electronics", value: 90 },
  { category: "Fashion", value: 70 },
  { category: "Groceries", value: 55 },
  { category: "Furniture", value: 40 },
];

const Forecast = () => {
  return (
    <div className="forecast-page">

      <h1 className="forecast-title">
        AI Forecast Analytics
      </h1>

      <div className="forecast-cards">

        <div className="forecast-card">
          <h3>Future Growth</h3>
          <h2>+24%</h2>
          <p>Expected next quarter</p>
        </div>

        <div className="forecast-card">
          <h3>Forecast Accuracy</h3>
          <h2>96%</h2>
          <p>AI prediction accuracy</p>
        </div>

        <div className="forecast-card">
          <h3>High Demand Product</h3>
          <h2>Electronics</h2>
          <p>Strong future sales trend</p>
        </div>

      </div>

      <div className="forecast-chart-box">

        <h2>Future Sales Prediction</h2>

        <ResponsiveContainer width="100%" height={350}>

          <LineChart data={forecastData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#444"
            />

            <XAxis
              dataKey="month"
              stroke="#ccc"
            />

            <YAxis stroke="#ccc" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="demand"
              stroke="#00d4ff"
              strokeWidth={4}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      <div className="forecast-chart-box">

        <h2>Category-wise AI Demand Prediction</h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={categoryData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#444"
            />

            <XAxis
              dataKey="category"
              stroke="#ccc"
            />

            <YAxis stroke="#ccc" />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#8b5cf6"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="forecast-insights">

        <h2>AI Insights</h2>

        <div className="insight-box">
          Electronics demand expected to increase by 24%.
        </div>

        <div className="insight-box">
          Winter season products may show high revenue growth.
        </div>

        <div className="insight-box">
          Furniture category may experience lower demand.
        </div>

      </div>

    </div>
  );
};

export default Forecast;