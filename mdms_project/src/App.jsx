// src/App.jsx
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Auth/Login";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

import Layout from "./components/layout/Layout";
import DashboardLayout from "./components/layout/DashboardLayout";
import ZoneDashboardLayout from "./components/layout/ZoneDashboardLayout";
import EnterpriseDashboardLayout from "./components/layout/EnterpriseDashboardLayout";

import Dashboard from "./pages/Dashboard/Dashboard";
import Bills from "./pages/Dashboard/Bills";
import BillDetails from "./pages/Dashboard/Billdetails";
import MeterData from "./pages/Dashboard/MeterData";
import AlertsAndNotifications from "./pages/Dashboard/Alerts";
import ProfileSettings from "./pages/Dashboard/ProfileSettings";

import ZoneDashboard from "./pages/ZoneDashboard/ZoneDashboard";
import MeterManagement from "./pages/ZoneDashboard/MeterManagement";
import UserManagement from "./pages/ZoneDashboard/UserManagement";
import ReportsAnalytics from "./pages/ZoneDashboard/ReportsAnalytics";
import ZoneSettingsNotifications from "./pages/ZoneDashboard/Settings";

import EnterpriseDashboard from "./pages/EnterpriseDasboard/EnterpriseDasboard";
import ZoneManagement from "./pages/EnterpriseDasboard/ZoneManagement";
import MeterManage from "./pages/EnterpriseDasboard/MeterManage";
import UserRoleManagement from "./pages/EnterpriseDasboard/UserRoleManagement";
import AuditLogs from "./pages/EnterpriseDasboard/AuditLogs";
import SettingsAndConfiguration from "./pages/EnterpriseDasboard/SettingsandConfiguration";

import NotFound from "./pages/Utility/NotFound";
import InternalServer from "./pages/Utility/InternalServer";
import Maintenance from "./pages/Utility/Maintenance";
import AccessDenied from "./pages/Utility/AccessDenied";
import Loading from "./pages/Utility/Loading";

import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC PAGES */}
        <Route element={<Layout />}>
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* PROTECTED ROUTES */}
        {/* <Route element={<ProtectedRoute />}> */}
          {/* DASHBOARD USER */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="bills" element={<Bills />} />
            <Route path="bills/:id" element={<BillDetails />} />
            <Route path="meter-data" element={<MeterData />} />
            <Route path="alerts" element={<AlertsAndNotifications />} />
            <Route path="profile" element={<ProfileSettings />} />
          </Route>

          {/* ZONE MANAGER */}
          <Route path="/zone" element={<ZoneDashboardLayout />}>
            <Route index element={<ZoneDashboard />} />
            <Route path="meter-management" element={<MeterManagement />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="reports" element={<ReportsAnalytics />} />
            <Route path="settings" element={<ZoneSettingsNotifications />} />
          </Route>

          {/* ENTERPRISE ADMIN */}
          <Route path="/enterprise" element={<EnterpriseDashboardLayout />}>
            <Route index element={<EnterpriseDashboard />} />
            <Route path="zones" element={<ZoneManagement />} />
            <Route path="meters" element={<MeterManage />} />
            <Route path="users" element={<UserRoleManagement />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="settings" element={<SettingsAndConfiguration />} />
          </Route>
        {/* </Route> */}

        {/* UTILITY PAGES */}
        <Route path="/404" element={<NotFound />} />
        <Route path="/500" element={<InternalServer />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/access-denied" element={<AccessDenied />} />
        <Route path="/loading" element={<Loading />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
