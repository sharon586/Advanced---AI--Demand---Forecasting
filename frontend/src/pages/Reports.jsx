import React from "react";
import "./Reports.css";

import jsPDF from "jspdf";
import "jspdf-autotable";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const Reports = () => {

  const reportData = [
    {
      month: "January",
      sales: 420000,
      forecast: 450000,
      growth: "8%",
    },
    {
      month: "February",
      sales: 380000,
      forecast: 430000,
      growth: "13%",
    },
    {
      month: "March",
      sales: 520000,
      forecast: 580000,
      growth: "11%",
    },
    {
      month: "April",
      sales: 610000,
      forecast: 670000,
      growth: "9%",
    },
  ];

  // PDF EXPORT
  const exportPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "AI Demand Forecast Report",
      14,
      20
    );

    doc.autoTable({
      startY: 35,

      head: [
        [
          "Month",
          "Sales",
          "Forecast",
          "Growth",
        ],
      ],

      body: reportData.map((item) => [
        item.month,
        item.sales,
        item.forecast,
        item.growth,
      ]),
    });

    doc.save("AI_Forecast_Report.pdf");
  };

  // EXCEL EXPORT
  const exportExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(reportData);

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Forecast Report"
    );

    const excelBuffer = XLSX.write(
      workbook,
      {
        bookType: "xlsx",
        type: "array",
      }
    );

    const fileData = new Blob(
      [excelBuffer],
      {
        type:
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
      }
    );

    saveAs(
      fileData,
      "AI_Forecast_Report.xlsx"
    );
  };

  return (
    <div className="reports-page">

      <div className="reports-header">

        <h1>
          Reports & Analytics
        </h1>

        <div className="report-buttons">

          <button
            className="excel-btn"
            onClick={exportExcel}
          >
            Export Excel
          </button>

          <button
            className="pdf-btn"
            onClick={exportPDF}
          >
            Export PDF
          </button>

        </div>
      </div>

      <div className="reports-grid">

        <div className="report-card">

          <h2>
            Monthly Forecast Report
          </h2>

          <p>
            AI generated monthly sales
            forecasting analytics.
          </p>

          <div className="report-stats">

            <div>
              <span>Total Sales</span>
              <h3>₹23 Lakhs</h3>
            </div>

            <div>
              <span>Accuracy</span>
              <h3>96%</h3>
            </div>

          </div>
        </div>

        <div className="report-card">

          <h2>
            Revenue Insights
          </h2>

          <p>
            AI generated business revenue
            insights and predictions.
          </p>

          <div className="report-stats">

            <div>
              <span>Growth</span>
              <h3>+32%</h3>
            </div>

            <div>
              <span>Revenue</span>
              <h3>₹31 Lakhs</h3>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Reports;