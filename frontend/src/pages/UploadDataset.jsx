import React from "react";
import { useState } from "react";

export default function UploadDataset() {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a CSV file");
      return;
    }

    alert(`Dataset Uploaded Successfully: ${file.name}`);

    console.log("Uploaded File:", file);

    
  };

  return (
    <div className="min-h-screen bg-[#020f2f] text-white p-10">
      <h1 className="text-6xl font-bold mb-12">Upload Dataset</h1>

      <div className="bg-[#162554] p-10 rounded-3xl w-[700px] shadow-2xl">
        <form onSubmit={handleUpload}>
          <div className="bg-[#22356d] p-6 rounded-2xl mb-8">
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setFile(e.target.files[0])}
              className="text-white"
            />

            {file && (
              <p className="mt-4 text-cyan-300">
                Selected File: {file.name}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-2xl text-2xl font-semibold transition duration-300"
          >
            Upload Dataset
          </button>
        </form>
      </div>
    </div>
  );
}