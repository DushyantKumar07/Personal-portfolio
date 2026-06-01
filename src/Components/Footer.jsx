export default function Footer() {
  return (
    <>
      <style>{`
        footer {
          padding: 2.5rem 2rem;
          background: #0a0908;
          border-top: 1px solid rgba(255,255,255,0.04);
        }
        .footer-inner {
          max-width: 1200px; margin: 0 auto;
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 1rem;
        }
        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem; font-weight: 700; color: #f5f0e8;
        }
        .footer-logo span { color: #f0a500; }
        .footer-copy {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.12em; color: #3a3530;
        }
        .footer-links {
          display: flex; gap: 1.5rem; list-style: none; margin: 0; padding: 0;
        }
        .footer-links a {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.12em; color: #3a3530; text-decoration: none;
          transition: color 0.25s;
        }
        .footer-links a:hover { color: #f0a500; }
      `}</style>

      <footer>
        <div className="footer-inner">
          <div className="footer-logo">
            Dushyant Kumar<span>.</span>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} Dushyant Kumar — Designed & built with
            care.
          </p>
          <ul className="footer-links">
            <li>
              <a href="https://github.com/DushyantKumar07">GitHub</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/dushyant-kumar-650521321/">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
