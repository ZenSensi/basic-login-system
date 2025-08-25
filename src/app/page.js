"use client";

import React, { useState } from "react";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";
import Dashboard from "./components/Dashboard";
import { authService } from "./services/authService";
import { LogIn, UserPlus } from "lucide-react";

export default function Page() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("login");
  const [message, setMessage] = useState("");

  const handleLogin = (credentials) => {
    const result = authService.login(credentials, users);
    if (result.success) {
      setCurrentUser(result.user);
      setMessage("Login successful! Welcome back!");
    } else {
      setMessage(result.message);
    }
  };

  const handleSignup = (userData) => {
    const result = authService.signup(userData, users);
    if (result.success) {
      setUsers(result.users);
      setMessage("Account created successfully! You can now log in.");
      setActiveTab("login");
    } else {
      setMessage(result.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setMessage("Logged out successfully");
  };

  const clearMessage = () => setMessage("");

  if (currentUser) {
    return (
      <Dashboard
        user={currentUser}
        onLogout={handleLogout}
        message={message}
        totalUsers={users.length}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Login System
          </h1>
          <p className="text-gray-600">Please sign in or create an account</p>
        </div>

        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => {
              setActiveTab("login");
              clearMessage();
            }}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === "login"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <LogIn className="w-4 h-4" />
            Login
          </button>
          <button
            onClick={() => {
              setActiveTab("signup");
              clearMessage();
            }}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2 ${
              activeTab === "signup"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            Sign Up
          </button>
        </div>

        {message && (
          <div
            className={`mb-4 p-3 rounded ${
              message.includes("successful") || message.includes("Welcome")
                ? "bg-green-100 border border-green-400 text-green-700"
                : "bg-red-100 border border-red-400 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        {activeTab === "login" ? (
          <LoginForm onLogin={handleLogin} />
        ) : (
          <SignupForm onSignup={handleSignup} />
        )}

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Demo: Users stored in memory</p>
          <p>Registered users: {users.length}</p>
        </div>
      </div>
    </div>
  );
}
