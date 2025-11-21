import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Demo users list
  const USERS = [
    {
      email: "jay@user.com",
      password: "123",
      role: "dashboard",
      redirect: "/dashboard",
    },
    {
      email: "admin@zone.com",
      password: "123",
      role: "zone",
      redirect: "/zone",
    },
    {
      email: "admin@enterprise.com",
      password: "123",
      role: "enterprise",
      redirect: "/enterprise",
    },
  ];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Load saved email if rememberMe was enabled previously
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser?.rememberMe) {
      setEmail(savedUser.email);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    // Matching user check
    const foundUser = USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!foundUser) {
      alert("Invalid email or password");
      return;
    }

    // Store logged-in user
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: foundUser.email,
        role: foundUser.role,
        rememberMe,
      })
    );

    navigate(foundUser.redirect, { replace: true });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-gray-100">
          {t("login")}
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("email")}
            </label>
            <input
              type="email"
              value={email}
              placeholder={t("email")}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-md p-2"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700 dark:text-gray-200">
              {t("password")}
            </label>
            <input
              type="password"
              value={password}
              placeholder={t("password")}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-md p-2"
            />
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2"
              />
              Remember Me
            </label>

            <Link to="/forgot-password" className="text-blue-600">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md"
          >
            Login
          </button>
        </form>

        {/* ------------------ Test Users Note ------------------ */}
        <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-700 rounded-md text-sm">
          <p className="font-semibold mb-2 text-gray-800 dark:text-gray-200">
            Available Test Users:
          </p>
          <ul className="text-gray-700 dark:text-gray-300 space-y-1">
            <li>• jay@user.com — 123 — Dashboard User</li>
            <li>• admin@zone.com — 123 — Zone Admin</li>
            <li>• admin@enterprise.com — 123 — Enterprise Admin</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
