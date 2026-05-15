import React from "react";
const UploadForm = ({
  setFile,
  handleUpload,
}) => {
  return (
    <div className="bg-white p-6 rounded shadow w-96">

      <h1 className="text-2xl mb-4">
        Upload Dataset
      </h1>

      <input
        type="file"
        className="mb-4"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        onClick={handleUpload}
        className="bg-black text-white px-4 py-2 w-full"
      >
        Upload
      </button>

    </div>
  );
};

export default UploadForm;