import React, { useState } from "react";
import { toast } from "react-toastify";

const AdminLogin = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    // Example login logic
    if (email === "admin@gmail.com" && password === "admin@123") {
      setToken("admin-token");
      toast.success("Login successful!");
    } else {
      toast.error("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-10 w-full max-w-md flex flex-col gap-6"
      >
        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Admin Login
        </h2>

        {/* Email */}
        <div className="flex flex-col">
          <label className="text-gray-700 mb-1 font-medium">Email</label>
          <input
            type="email"
            placeholder="admin@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none"
            required
          />
        </div>

        {/* Password */}
        <div className="flex flex-col">
          <label className="text-gray-700 mb-1 font-medium">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 px-4 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none"
            required
          />
        </div>

        {/* Links */}
        <div className="flex justify-between text-sm text-gray-600">
          <button
            type="button"
            className="hover:underline"
            onClick={() => toast.info("Forgot password clicked")}
          >
            Forgot password?
          </button>
          <button
            type="button"
            className="hover:underline"
            onClick={() => toast.info("Create account clicked")}
          >
            Create account
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full h-12 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;