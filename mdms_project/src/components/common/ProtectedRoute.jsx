// src/components/common/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const user = JSON.parse(localStorage.getItem("user"));

  if (!isLoggedIn || !user || !user.role) {
    return <Navigate to="/" replace />;
  }

  const role = user.role;

  const ALLOWED = {
    dashboard: "/dashboard",
    zone: "/zone",
    enterprise: "/enterprise",
  };

  const basePath = ALLOWED[role];

  if (!location.pathname.startsWith(basePath)) {
    return <Navigate to={`${basePath}/dashboard`} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
