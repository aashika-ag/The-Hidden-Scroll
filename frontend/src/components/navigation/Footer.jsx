
import { Link, useLocation, useNavigate } from "react-router-dom";

function NinjaStar({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 2L24 14L37 9L29 20L37 31L24 26L20 38L16 26L3 31L11 20L3 9L16 14L20 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (id) => {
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
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <NinjaStar size={34} />
          <h2>THE HIDDEN SCROLL</h2>
          <p>Every legend begins with a story waiting to be written.</p>
        </div>

        <div className="footer-navigation">
          <h3>EXPLORE</h3>
          <button onClick={() => goToSection("home")}>Home</button>
          <button onClick={() => goToSection("story")}>The Story</button>
          <button onClick={() => goToSection("how-it-works")}>How It Works</button>
        </div>

        <div className="footer-navigation">
          <h3>YOUR REALM</h3>
          <Link to="/login">Participant / Judge / Admin Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-quote">
          <span>THE WAY OF THE SHINOBI</span>
          <p>
            "A true legend is not born. It is created through courage,
            creativity and perseverance."
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} The Hidden Scroll. All rights reserved.</span>
        <span>CRAFTED WITH PURPOSE <NinjaStar size={13} /></span>
      </div>
    </footer>
  );
}
