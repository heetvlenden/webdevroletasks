import { useState,useRef,useEffect } from "react";

import { Mail, Lock, User, CreditCard, AlertCircle, CheckCircle } from "lucide-react";
import API from "../services/api";
import AuthLayout from "../components/AuthLayout";
import React from 'react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    aadhaar: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef(null);
 const fields = [
    { name: "name", icon: User, placeholder: "John Doe", type: "text" },
    { name: "email", icon: Mail, placeholder: "you@example.com", type: "email" },
    { name: "password", icon: Lock, placeholder: "••••••••", type: "password" },
    { name: "aadhaar", icon: CreditCard, placeholder: "1234 5678 9012", type: "text" }
  ];
  // Load Turnstile script
    useEffect(() => {
      if (document.querySelector('script[src*="turnstile"]')) {
        return;
      }
  
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
  
      return () => {
        const scriptElement = document.querySelector('script[src*="turnstile"]');
        if (scriptElement && scriptElement.parentNode === document.body) {
          document.body.removeChild(scriptElement);
        }
      };
    }, []);

    // Setup Turnstile callback - SEPARATE useEffect
      useEffect(() => {
        window.onTurnstileSuccess = (token) => {
          console.log("Turnstile token received:", token); // Debug log
          setTurnstileToken(token);
        };
    
        return () => {
          delete window.onTurnstileSuccess;
        };
      }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault(); // Prevent default form submission
  setError("");
  setSuccess("");

  // Check if Turnstile token exists
  if (!turnstileToken) {
    setError("Please complete the verification challenge");
    return;
  }

  setLoading(true);
  try {
    const res = await API.post("/signup", {
      ...formData,
      turnstileToken: turnstileToken // Send token to backend
    });
    setSuccess("Registration successful! Please login.");
    setFormData({ name: "", email: "", password: "", aadhaar: "" });
    
    // Reset Turnstile after successful signup
    if (window.turnstile && turnstileRef.current) {
      window.turnstile.reset(turnstileRef.current);
    }
    setTurnstileToken("");
  } catch (err) {
    setError(err.response?.data?.message || "Signup failed");
    
    // Reset Turnstile on error
    if (window.turnstile && turnstileRef.current) {
      window.turnstile.reset(turnstileRef.current);
    }
    setTurnstileToken("");
  } finally {
    setLoading(false);
  }
};

  return (
    <AuthLayout title="Create Account" subtitle="Join us today">
      <div className="space-y-6">
        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-700 dark:text-green-400 text-sm">
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* Form Fields */}
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.name} className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                {field.name}
              </label>
              <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={field.type}
                  name={field.name}
                  required
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                  placeholder={field.placeholder}
                />
              </div>
            </div>
          );
        })}

        {/* Cloudflare Turnstile Widget */}
        <div className="flex justify-center">
          <div
            ref={turnstileRef}
            className="cf-turnstile"
            data-sitekey="0x4AAAAAACIFf0UN_guzMHrX"
            data-callback="onTurnstileSuccess"
            data-theme="auto"
          ></div>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          onKeyDown={(e)=>{
            if (e.key === 'Enter' && !loading) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Creating account...
            </span>
          ) : (
            "Sign Up"
          )}
        </button>

        {/* Footer Links */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            Sign in
          </a>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Signup;