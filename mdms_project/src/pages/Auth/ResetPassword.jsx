// src/pages/Auth/ResetPassword.jsx
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // 🧠 Step 1: State for inputs
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🧠 Step 2: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !newPassword || !confirmPassword) {
      setError(t("fillAllFields") || "Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError(t("passwordMismatch") || "Passwords do not match");
      return;
    }

    // Fake success (demo only)
    setSuccess(t("passwordUpdated") || "Password updated successfully!");
    localStorage.setItem("resetEmail", email); // optional persistence
    setEmail("");
    setNewPassword("");
    setConfirmPassword("");

    // Redirect after short delay
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md w-full max-w-sm transition-colors">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-gray-100">
          {t("Reset Password") || "Reset password"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("email")}
            </label>
            <input
              type="email"
              placeholder="abc@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("New Password") || "New Password"}
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("Confirm Password") || "Confirm Password"}
            </label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              required
            />
          </div>

          {/* Error message */}
          {error && <p className="text-red-600 text-center">{error}</p>}

          {/* Success message */}
          {success && <p className="text-green-600 text-center">{success}</p>}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full border-2 border-gray-800 dark:border-gray-100 py-2 rounded-full hover:bg-gray-800 hover:text-white dark:hover:bg-gray-100 dark:hover:text-gray-900 transition"
          >
            {t("updatePassword") || "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
