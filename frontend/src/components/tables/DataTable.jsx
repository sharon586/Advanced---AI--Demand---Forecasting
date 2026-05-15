import React from "react";
const DataTable = () => {
  const rows = [
    { id: 1, product: "Laptop", sales: 1200 },
    { id: 2, product: "Phone", sales: 900 },
    { id: 3, product: "Tablet", sales: 700 },
  ];

  return (
    <div className="bg-gray-900 p-6 rounded-xl shadow-lg overflow-auto">
      <h2 className="text-xl font-bold text-cyan-400 mb-4">
        Sales Data
      </h2>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-800">
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Product</th>
            <th className="p-3 text-left">Sales</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-gray-700 hover:bg-gray-800"
            >
              <td className="p-3">{row.id}</td>
              <td className="p-3">{row.product}</td>
              <td className="p-3">{row.sales}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;