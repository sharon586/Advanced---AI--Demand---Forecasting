import React from "react";
import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Sneha");
  const [email, setEmail] = useState("sneha@gmail.com");

  const handleSave = (e) => {
    e.preventDefault();

    // Save into localStorage
    localStorage.setItem(
      "userSettings",
      JSON.stringify({
        name,
        email,
      })
    );

    alert("Settings Saved Successfully!");
  };

  return (
    <div className="min-h-screen bg-[#020f2f] text-white p-10">
      <h1 className="text-6xl font-bold mb-12">Settings</h1>

      <div className="bg-[#162554] p-10 rounded-3xl w-[700px] shadow-2xl">
        <form onSubmit={handleSave}>
          {/* Full Name */}
          <div className="mb-8">
            <label className="block text-gray-300 mb-3 text-xl">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#22356d] text-white p-5 rounded-2xl outline-none text-xl"
            />
          </div>

          {/* Email */}
          <div className="mb-8">
            <label className="block text-gray-300 mb-3 text-xl">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#22356d] text-white p-5 rounded-2xl outline-none text-xl"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-2xl text-2xl font-semibold transition duration-300"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}