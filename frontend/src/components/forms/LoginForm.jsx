import React from "react";
const LoginForm = ({
  email,
  password,
  setEmail,
  setPassword,
  handleSubmit,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <button className="w-full bg-cyan-500 hover:bg-cyan-600 p-3 rounded font-bold">
        Login
      </button>
    </form>
  );
};

export default LoginForm;