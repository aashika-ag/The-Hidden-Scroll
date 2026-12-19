
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", id: "home" },
  { label: "The Story", id: "story" },
  { label: "How It Works", id: "how-it-works" },
];

function NinjaStar({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 2L24 14L37 9L29 20L37 31L24 26L20 38L16 26L3 31L11 20L3 9L16 14L20 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const goToSection = (id) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTarget: id } });
      return;
    }

    const section = document.getElementById(id);
    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header className={`site-navbar ${solid ? "solid" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <NinjaStar size={30} />
          <span>
            <strong>THE HIDDEN SCROLL</strong>
            <small>SHINOBI TALES</small>
          </span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
          {links.map((link) => (
            <button type="button" key={link.id} onClick={() => goToSection(link.id)}>
              {link.label}
            </button>
          ))}

          <Link to="/leaderboard" className="navbar-public-link" onClick={() => setMenuOpen(false)}>
            Leaderboard
          </Link>

          <Link to="/login" className="navbar-login" onClick={() => setMenuOpen(false)}>
            Enter the Realm
          </Link>
        </nav>

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
