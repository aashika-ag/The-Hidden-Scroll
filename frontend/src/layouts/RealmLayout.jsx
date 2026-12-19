
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Flower2,
  LayoutDashboard,
  ScrollText,
  Users,
  ClipboardCheck,
  Settings,
  Trophy,
  LogOut,
  Menu,
  X,
  FileText,
  UserCog,
  Scale,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/Participant.css";

const realmConfig = {
  JUDGE: {
    title: "JUDGE REALM",
    heading: "THE REVIEW CHAMBER",
    links: [
      { to: "/judge", label: "Overview", icon: LayoutDashboard, end: true },
      { to: "/judge/assignments", label: "Assigned Scrolls", icon: ScrollText },
      { to: "/judge/evaluations", label: "My Evaluations", icon: ClipboardCheck },
      { to: "/judge/leaderboard", label: "Leaderboard", icon: Trophy },
    ],
  },
  ADMIN: {
    title: "ADMIN REALM",
    heading: "REALM MANAGEMENT",
    links: [
      { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
      { to: "/admin/users", label: "Users", icon: UserCog },
      { to: "/admin/teams", label: "Teams", icon: Users },
      { to: "/admin/submissions", label: "Submissions", icon: ScrollText },
      { to: "/admin/assignments", label: "Judge Assignments", icon: Scale },
      { to: "/admin/criteria", label: "Scoring Criteria", icon: Settings },
      { to: "/admin/results", label: "Results", icon: Trophy },
    ],
  },
};

export default function RealmLayout({ role }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const config = realmConfig[role];

  const logout = () => {
    signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="portal-brand">
          <Flower2 size={30} />
          <div>
            <strong>THE HIDDEN SCROLL</strong>
            <small>{config.title}</small>
          </div>
        </div>

        <div className="sidebar-label">{config.heading}</div>

        <nav className="sidebar-nav">
          {config.links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="user-details">
              <strong>{user?.name}</strong>
              <small>{role === "ADMIN" ? "Administrator" : "Judge"}</small>
            </div>
          </div>

          <button className="sidebar-logout" onClick={logout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="portal-main">
        <header className="portal-topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="topbar-breadcrumb">
            THE HIDDEN SCROLL <span>/</span> {role}
          </div>

          <div className="topbar-greeting">
            Welcome, {user?.name?.split(" ")[0]}
          </div>
        </header>

        <div className="portal-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
