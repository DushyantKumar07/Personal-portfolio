import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          transition: background 0.4s, box-shadow 0.4s, backdrop-filter 0.4s;
          padding: 0 2rem;
        }
        .navbar.scrolled {
          background: rgba(10, 9, 8, 0.85);
          backdrop-filter: blur(14px);
          box-shadow: 0 1px 0 rgba(255,200,80,0.08);
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto;
          display: flex; align-items: center; justify-content: space-between;
          height: 70px;
        }
        .logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem; font-weight: 700;
          color: #f5f0e8; letter-spacing: -0.5px;
          cursor: pointer; text-decoration: none;
        }
        .logo span { color: #f0a500; }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; margin: 0; padding: 0; }
        .nav-links button {
          background: none; border: none; cursor: pointer;
          font-family: 'DM Mono', monospace; font-size: 0.78rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #a89f94; transition: color 0.25s;
          padding: 0;
        }
        .nav-links button:hover { color: #f0a500; }
        .nav-cta {
          background: none; border: 1px solid #f0a500;
          color: #f0a500; padding: 0.45rem 1.2rem;
          border-radius: 2px; cursor: pointer;
          font-family: 'DM Mono', monospace; font-size: 0.75rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          transition: background 0.25s, color 0.25s;
        }
        .nav-cta:hover { background: #f0a500; color: #0a0908; }
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 4px;
        }
        .hamburger span {
          display: block; width: 24px; height: 1.5px;
          background: #f5f0e8; transition: transform 0.3s, opacity 0.3s;
        }
        .hamburger.open span:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }
        .mobile-menu {
          display: none; position: fixed; inset: 0; top: 70px;
          background: rgba(10,9,8,0.97); backdrop-filter: blur(20px);
          flex-direction: column; align-items: center; justify-content: center;
          gap: 2.5rem; z-index: 99;
        }
        .mobile-menu.open { display: flex; }
        .mobile-menu button {
          background: none; border: none; cursor: pointer;
          font-family: 'Playfair Display', serif; font-size: 2rem;
          color: #f5f0e8; transition: color 0.25s;
        }
        .mobile-menu button:hover { color: #f0a500; }
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#contact" className="logo" onClick={() => scrollTo("hero")}>
            Dushyant Kumar<span>.</span>
          </a>
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l}>
                <button onClick={() => scrollTo(l)}>{l}</button>
              </li>
            ))}
          </ul>
          <button className="nav-cta" onClick={() => scrollTo("Contact")}>
            Hire Me
          </button>
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {links.map((l) => (
          <button key={l} onClick={() => scrollTo(l)}>
            {l}
          </button>
        ))}
      </div>
    </>
  );
}
