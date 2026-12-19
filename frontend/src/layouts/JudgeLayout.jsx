import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Home,
  ScrollText,
  ClipboardCheck,
  Trophy,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Participant.css";

const links = [
  { to: "/judge", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/judge/assignments", label: "Assigned Scrolls", icon: ScrollText },
  { to: "/judge/evaluations", label: "My Evaluations", icon: ClipboardCheck },
  { to: "/judge/leaderboard", label: "Leaderboard", icon: Trophy },
];

export default function JudgeLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="realm-shell judge-shell">
      <aside className={`realm-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="realm-brand">
          <span className="brand-symbol">花</span>
          <div>
            <h2>The Hidden Scroll</h2>
            <span>Judge Realm</span>
          </div>
        </div>

        <nav className="realm-nav">
          <NavLink to="/" end onClick={() => setMenuOpen(false)} className="realm-nav-link realm-home-link">
            <Home size={19} /><span>Home</span>
          </NavLink>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `realm-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="realm-sidebar-bottom">
          <div className="realm-user">
            <span className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || "J"}
            </span>
            <div>
              <strong>{user?.name || "Judge"}</strong>
              <small>Judge</small>
            </div>
          </div>

          <button className="realm-logout" onClick={handleLogout}>
            <LogOut size={18} /> Log out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="realm-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="realm-main">
        <header className="realm-topbar">
          <button
            className="realm-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <span className="realm-topbar-welcome">Welcome, {user?.name || "Judge"}</span>
          {user?.isPreview && <span className="preview-badge">LOCAL PREVIEW</span>}
          <div className="realm-topbar-actions">
            <Link to="/" className="realm-topbar-action" onClick={() => setMenuOpen(false)}><Home size={16} /> Home</Link>
            <button type="button" className="realm-topbar-action realm-topbar-logout" onClick={handleLogout}><LogOut size={16} /> Log out</button>
          </div>
        </header>

        <div className="realm-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
