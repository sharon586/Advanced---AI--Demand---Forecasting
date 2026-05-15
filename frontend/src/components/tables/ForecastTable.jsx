import React from "react";
const ForecastTable = () => {
  const data = [
    { month: "June", demand: 1200 },
    { month: "July", demand: 1500 },
    { month: "August", demand: 1800 },
  ];

  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg overflow-auto">
      <h2 className="text-xl font-bold text-cyan-400 mb-4">
        Forecast Results
      </h2>

      <table className="w-full">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-3 text-left">Month</th>
            <th className="p-3 text-left">Predicted Demand</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              className="border-b border-gray-700 hover:bg-gray-800"
            >
              <td className="p-3">{item.month}</td>
              <td className="p-3">{item.demand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ForecastTable;