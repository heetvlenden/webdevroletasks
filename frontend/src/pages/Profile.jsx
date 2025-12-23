import { use, useEffect, useState } from "react";
import { User, Mail, CreditCard, LogOut, Loader2, Eye, EyeOff } from "lucide-react";
import React from 'react';
import API from "../services/api";
import { useNavigate } from "react-router-dom";
// Mock API - replace with: import api from "../services/api";


export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAadhaar, setShowAadhaar] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    API.get("/profile")
      .then((res) => {
        setUser(res.data);
        setLoading(false);

      })
      .catch((err) => {
        if (err.response?.status === 401) {
          setError("You are not authorized to access this page. Please log in.");
        } else {
          setError("Something went wrong. Please try again later.");
        }
        setLoading(false);
      });

  }, []);

  const logout = async () => {
    try {
      await API.post("/logout");
      // navigate to login - replace with: navigate("/login");
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout error:", err);
      window.location.href = "/login";
    }
  };
  const maskAadhaar = (aadhaar) => {
    if (!aadhaar) return "";
    return "XXXX XXXX " + aadhaar.slice(-4);
  };
  const formatAadhaar = (aadhaar) => {
    if (!aadhaar) return "";
    return aadhaar.replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3");
  };
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" />
          <p className="text-gray-600 dark:text-gray-400">Loading your profile...</p>
        </div>
      </div>
    );
  }
  if (!loading && error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
        <div className="bg-white dark:bg-gray-800 max-w-md w-full rounded-2xl shadow-xl p-8 text-center border border-gray-100 dark:border-gray-700">



          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Access Denied
          </h2>

          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {error}
          </p>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 px-4 py-8">

      <div className="max-w-2xl mx-auto pt-20">
        {/* Profile Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300">
          {/* Header with Gradient */}
          <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative">
            <div className="absolute -bottom-12 left-8">
              <div className="w-24 h-24 rounded-full bg-white dark:bg-gray-800 p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <User className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="pt-16 px-8 pb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {user.name}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Member Profile
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              {/* Email */}
              <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 transition-colors duration-200 hover:border-blue-300 dark:hover:border-blue-600">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Email Address
                  </p>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Aadhaar */}
              <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 transition-colors duration-200 hover:border-purple-300 dark:hover:border-purple-600">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <CreditCard className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Aadhaar Number
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-900 dark:text-white font-medium font-mono">
                     {showAadhaar ? formatAadhaar(user.aadhaar) : maskAadhaar(user.aadhaar)}
                    </p>
                    <button
                      onClick={() => setShowAadhaar(!showAadhaar)}
                      className="p-2 hover:bg-purple-200 dark:hover:bg-purple-800 rounded-lg transition-colors"
                      aria-label={showAadhaar ? "Hide Aadhaar" : "Show Aadhaar"}
                    >
                      {showAadhaar ? (
                        <EyeOff className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      ) : (
                        <Eye className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}