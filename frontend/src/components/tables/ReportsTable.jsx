import React from "react";
const ReportsTable = ({ reports }) => {
  return (
    <table className="table-auto w-full bg-white shadow rounded">

      <thead className="bg-black text-white">

        <tr>
          <th className="p-3">
            Month
          </th>

          <th className="p-3">
            Sales
          </th>
        </tr>

      </thead>

      <tbody>

        {reports.map((item, index) => (
          <tr
            key={index}
            className="border-b"
          >
            <td className="p-3">
              {item.month}
            </td>

            <td className="p-3">
              {item.sales}
            </td>
          </tr>
        ))}

      </tbody>

    </table>
  );
};

export default ReportsTable;