import React from "react";
const RegisterForm = ({
  username,
  email,
  password,
  role,
  setUsername,
  setEmail,
  setPassword,
  setRole,
  handleSubmit,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full p-3 rounded bg-gray-800 border border-gray-700"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-3 rounded bg-gray-800 border border-gray-700"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-3 rounded bg-gray-800 border border-gray-700"
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full p-3 rounded bg-gray-800 border border-gray-700"
      >
        <option value="Admin">Admin</option>
        <option value="Manager">Manager</option>
        <option value="Analyst">Analyst</option>
      </select>

      <button className="w-full bg-cyan-500 hover:bg-cyan-600 p-3 rounded font-bold">
        Register
      </button>
    </form>
  );
};

export default RegisterForm;