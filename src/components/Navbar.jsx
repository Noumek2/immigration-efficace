import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar({ currentPage, setPage }) {
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 40);
      if (current < 60) { setVisible(true); setLastScroll(current); return; }
      setVisible(current < lastScroll);
      setLastScroll(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const links = [
    { id: "accueil", label: "Accueil" },
    { id: "apropos", label: "À Propos" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar-custom ${visible ? "nav-visible" : "nav-hidden"} ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="container-xl nav-inner">
        <div className="logo-block" onClick={() => setPage("accueil")} style={{ cursor: "pointer" }}>
          <span className="logo-lib">Liberté</span>
          <span className="logo-service"> Service</span>
          <span className="logo-tagline">Immigration Efficace Canada</span>
        </div>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.id}>
              <button
                className={`nav-btn ${currentPage === l.id ? "active" : ""}`}
                onClick={() => setPage(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => setPage("contact")}>
          Consultation Gratuite
        </button>
      </div>
    </nav>
  );
}
