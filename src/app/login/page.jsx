"use client";

import React from "react";
import { FaUser, FaLock } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-1">Login</h1>
        <p className="text-center text-gray-500 mb-6">Login to your account</p>

        <form className="space-y-4">
          {/* User ID */}
          <div>
            <label className="block text-sm font-medium mb-1">User ID</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaUser className="text-gray-400" />
              <input
                type="text"
                placeholder="Enter user id"
                className="w-full px-3 py-2 focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="flex items-center border rounded-lg px-3">
              <FaLock className="text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-3 py-2 focus:outline-none"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-2.5 bg-black text-white rounded-lg font-semibold hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <div className="flex justify-between text-sm text-gray-500 mt-4">
          <a href="#" className="hover:underline">Forgot password?</a>
          <a href="/register" className="hover:underline font-medium text-black">Create account</a>
        </div>
      </div>
    </div>
  );
}
