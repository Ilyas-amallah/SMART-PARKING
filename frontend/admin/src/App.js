import { Routes, Route, Link, useNavigate, useLocation, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Parks from "./pages/Parks";
import Users from "./pages/Users";
import Places from "./pages/Places";
import Messages from "./pages/Messages";
import Payments from "./pages/Payments";
import Login from "./pages/AdminLogin";

/* ───────── AUTH ───────── */
const isAuthenticated = () => {
  return localStorage.getItem("token") !== null;
};

const isAdmin = () => {
  return localStorage.getItem("role") === "admin";
};

/* ───────── PROTECTED ROUTE ───────── */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ───────── ICONS (your original ones) ───────── */
const IconDashboard = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
  </svg>
);

const IconParks = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 17V9h4a3 3 0 0 1 0 6H9" />
  </svg>
);

const IconUsers = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="9" cy="7" r="4" />
  </svg>
);

const IconMessages = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M21 15H7l-4 4V5h18z" />
  </svg>
);

const IconPayments = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="1" y="4" width="22" height="16" />
  </svg>
);

const IconLogout = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
  </svg>
);

/* ───────── HEX LOGO ───────── */
const HexLogoSmall = () => (
  <svg width="30" height="30" viewBox="0 0 64 64" fill="none">
    <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#2E6DB4" stroke="#4A8FD4" />
    <text x="32" y="42" textAnchor="middle" fontSize="26" fill="#fff">P</text>
  </svg>
);

/* ───────── NAV STYLE ───────── */
const NAV_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:wght@700&display=swap');

  body {
    font-family: 'DM Sans', Arial, sans-serif;
    background: #F3F4F6;
    margin: 0;
  }

  .scp-navbar {
    background: #0F2544;
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 12px rgba(0,0,0,.25);
  }

  .scp-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    color: white;
    text-decoration: none;
  }

  .scp-logo-text {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 700;
  }

  .scp-logo-text span {
    display: block;
    font-size: 9px;
    color: #B3D4F0;
  }

  .scp-nav-links {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .scp-nav-link {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 7px;
    color: #B3D4F0;
    text-decoration: none;
    font-size: 13px;
    transition: 0.2s;
  }

  .scp-nav-link:hover {
    background: rgba(255,255,255,.1);
    color: #fff;
  }

  .scp-nav-link.active {
    background: #2E6DB4;
    color: #fff;
  }

  .scp-logout {
    margin-left: 15px;
    background: rgba(220,38,38,.15);
    border: 1px solid rgba(220,38,38,.3);
    color: #FCA5A5;
    padding: 7px 14px;
    border-radius: 7px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .scp-content {
    padding: 20px;
  }
`;

/* ───────── NAVBAR ───────── */
function Navbar({ onLogout }) {
  const location = useLocation();

  const items = [
    { to: "/", label: "Dashboard", Icon: IconDashboard },
    { to: "/parks", label: "Parks", Icon: IconParks },
    { to: "/users", label: "Users", Icon: IconUsers },
    { to: "/messages", label: "Messages", Icon: IconMessages },
    { to: "/payments", label: "Payments", Icon: IconPayments },
  ];

  return (
    <div className="scp-navbar">
      <Link to="/" className="scp-logo">
        <HexLogoSmall />
        <div className="scp-logo-text">
          SmartCity Parking
          <span>Admin Panel</span>
        </div>
      </Link>

      <div className="scp-nav-links">
        {items.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to}
            className={`scp-nav-link ${location.pathname === to ? "active" : ""}`}
          >
            <Icon />
            {label}
          </Link>
        ))}

        <button className="scp-logout" onClick={onLogout}>
          <IconLogout />
          Logout
        </button>
      </div>
    </div>
  );
}

/* ───────── APP ───────── */
function App() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(isAuthenticated());

  const login = () => {
    localStorage.setItem("auth", "true");
    setAuth(true);
    navigate("/");
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setAuth(false);
    navigate("/login");
  };

  return (
    <>
      <style>{NAV_CSS}</style>

      <Routes>
        {/* LOGIN */}
        <Route path="/login" element={<Login onLogin={login} />} />

        {/* PROTECTED AREA */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <>
                <Navbar onLogout={logout} />

                <div className="scp-content">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/parks" element={<Parks />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/places/:id" element={<Places />} />
                  </Routes>
                </div>
              </>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;