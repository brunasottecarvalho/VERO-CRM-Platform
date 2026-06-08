import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserRound,
  Clock3,
  Calendar as CalendarIcon,
  Settings as SettingsIcon,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import LeadDetails from "./pages/LeadDetails";
import Timeline from "./pages/Timeline";
import Calendar from "./pages/Calendar";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import veroSidebarLogo from "./assets/vero-logo.png";

function AppContent() {
  const location = useLocation();

  const isLoginPage = location.pathname === "/login";
const isLandingPage = location.pathname === "/landing";

  if (isLoginPage || isLandingPage) {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/landing" element={<Landing />} />
    </Routes>
  );
}

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* Sidebar */}
      <div
        className="text-white p-4"
        style={{
  width: "300px",
  backgroundColor: "#061633",
  height: "100vh",
}}
      >
        <div className="mb-5">
          <img
  src={veroSidebarLogo}
  alt="VERO"
  style={{
    width: "140px",
    height: "auto"
  }}
/>
        </div>

        <div className="mb-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
        </div>

        <div className="mb-2">
          <NavLink
            to="/leads"
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <Users size={18} />
            Leads
          </NavLink>
        </div>

        <div className="mb-2">
          <NavLink
            to="/lead-details"
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <UserRound size={18} />
            <span style={{ whiteSpace: "nowrap" }}>
  Lead Details
</span>
          </NavLink>
        </div>

        <div className="mb-2">
          <NavLink
            to="/timeline"
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <Clock3 size={18} />
            Timeline
          </NavLink>
        </div>

        <div className="mb-2">
          <NavLink
            to="/calendar"
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <CalendarIcon size={18} />
            Calendar
          </NavLink>
        </div>

        <div className="mb-2">
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 text-decoration-none p-3 rounded text-white ${
                isActive ? "vero-active" : ""
              }`
            }
          >
            <SettingsIcon size={18} />
            Settings
          </NavLink>
        </div>
      </div>

      {/* Conteúdo */}
      <div
  style={{
    width: "calc(100vw - 300px)",
    padding: "24px",
    overflowX: "auto",
  }}
>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/lead-details" element={<LeadDetails />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;