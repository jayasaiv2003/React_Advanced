// src/pages/ForgotPassword/ForgotPassword.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ForgotPassword = () => {
  const { t } = useTranslation();

  // 🧠 Step 1: State for email input
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // 🧩 Step 2: Load persisted email from localStorage (optional)
  useEffect(() => {
    const savedEmail = localStorage.getItem("forgotEmail");
    if (savedEmail) setEmail(savedEmail);
  }, []);

  // 🧠 Step 3: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      alert(t("enterEmail") || "Please enter your email");
      return;
    }

    // Save email to localStorage (optional)
    localStorage.setItem("forgotEmail", email);

    // Fake success message
    setMessage(t("resetLinkSent") || "Password reset link sent to your email!");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-gray-100">
          {t("forgotPassword")}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input */}
          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("email")}
            </label>
            <input
              type="email"
              placeholder={t("email")}
              value={email} // controlled input
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>

          {/* Send reset link button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {t("sendResetLink")}
          </button>

          {/* Success message */}
          {message && (
            <p className="text-green-600 text-center mt-2">{message}</p>
          )}

          {/* Back to login link */}
          <Link
            to="/"
            className="block text-center text-blue-600 hover:underline mt-4"
          >
            {t("backToLogin")}
          </Link>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
