import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Home,
  Users,
  UsersRound,
  ScrollText,
  UserCheck,
  ClipboardList,
  Trophy,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/Participant.css";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/teams", label: "Teams", icon: UsersRound },
  { to: "/admin/submissions", label: "Submissions", icon: ScrollText },
  { to: "/admin/assignments", label: "Judge Assignments", icon: UserCheck },
  { to: "/admin/criteria", label: "Evaluation Criteria", icon: ClipboardList },
  { to: "/admin/results", label: "Results", icon: Trophy },
];

export default function AdminLayout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    signOut();
    navigate("/login", { replace: true });
  };

  return (
    <div className="realm-shell admin-shell">
      <aside className={`realm-sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="realm-brand">
          <span className="brand-symbol">花</span>
          <div>
            <h2>The Hidden Scroll</h2>
            <span>Admin Realm</span>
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
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </span>
            <div>
              <strong>{user?.name || "Administrator"}</strong>
              <small>Administrator</small>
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
          <span className="realm-topbar-welcome">Administration · {user?.name || "Admin"}</span>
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
