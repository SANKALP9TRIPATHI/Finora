import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  MdDashboard,
  MdAccountBalanceWallet,
  MdVisibility,
  MdLogout,
  MdLightMode,
  MdDarkMode,
} from "react-icons/md";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: MdDashboard },
  { path: "/portfolios", label: "Portfolios", icon: MdAccountBalanceWallet },
  { path: "/watchlist", label: "Watchlist", icon: MdVisibility },
];

function Sidebar() {
  const { logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <aside
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "var(--bg-sidebar)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        padding: "0",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Brand */}
      <div
        style={{
          padding: "28px 24px 24px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "26px",
            fontWeight: 700,
            letterSpacing: "-0.5px",
            margin: 0,
            background: "linear-gradient(135deg, var(--accent) 0%, #8fd4c4 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          FINORA
        </h1>
        <p
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            marginTop: "4px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          Portfolio Tracker
        </p>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "12px 16px",
                  borderRadius: "var(--radius-md)",
                  color: isActive ? "#fff" : "var(--text-muted)",
                  background: isActive
                    ? "rgba(102, 179, 161, 0.15)"
                    : "transparent",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: isActive ? 600 : 500,
                  transition: "all 0.2s ease",
                  position: "relative",
                  overflow: "hidden",
                  borderLeft: isActive
                    ? "3px solid var(--accent)"
                    : "3px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "var(--bg-sidebar-hover)";
                    e.currentTarget.style.color = "#e2e8f0";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--text-muted)";
                  }
                }}
              >
                <Icon
                  size={20}
                  style={{
                    color: isActive ? "var(--accent)" : "inherit",
                    transition: "color 0.2s",
                    flexShrink: 0,
                  }}
                />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div
        style={{
          padding: "16px 12px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.06)",
            color: "var(--text-muted)",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "var(--font-body)",
            transition: "all 0.2s ease",
            width: "100%",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.08)";
            e.currentTarget.style.color = "#e2e8f0";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            e.currentTarget.style.color = "var(--text-muted)";
          }}
        >
          {darkMode ? (
            <MdLightMode size={18} style={{ color: "#fbbf24" }} />
          ) : (
            <MdDarkMode size={18} style={{ color: "#8899aa" }} />
          )}
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px 16px",
            borderRadius: "var(--radius-md)",
            background: "rgba(231, 76, 90, 0.1)",
            border: "1px solid rgba(231, 76, 90, 0.15)",
            color: "var(--danger)",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: 500,
            fontFamily: "var(--font-body)",
            transition: "all 0.2s ease",
            width: "100%",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(231, 76, 90, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(231, 76, 90, 0.1)";
          }}
        >
          <MdLogout size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;