import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ref.current?.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const facts = [
    {
      icon: "🎓",
      label: "Education",
      value: "MCA, Shri Venkateshwara University",
    },
    { icon: "📍", label: "Location", value: "Delhi, India" },
    { icon: "💼", label: "Currently", value: "Fresher" },
    { icon: "🌐", label: "Languages", value: "English, Hindi" },
  ];

  return (
    <>
      <style>{`
        #about {
          padding: 8rem 2rem;
          background: #0d0c0a;
        }
        .section-inner {
          max-width: 1200px; margin: 0 auto;
        }
        .section-label {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.25em; text-transform: uppercase;
          color: #f0a500; margin-bottom: 1rem;
          display: flex; align-items: center; gap: 1rem;
        }
        .section-label::after {
          content: ""; flex: 0 0 40px; height: 1px; background: #f0a500;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700; color: #f5f0e8; margin: 0 0 3rem;
          line-height: 1.15;
        }
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start;
        }
        .about-text p {
          font-family: 'Lora', serif; font-size: 1.05rem;
          color: #7a7269; line-height: 1.9; margin-bottom: 1.4rem;
        }
        .about-text strong { color: #f5f0e8; font-style: italic; }
        .about-download {
          margin-top: 2rem;
          background: none; border: 1px solid rgba(240,165,0,0.3);
          color: #f0a500; padding: 0.7rem 1.8rem;
          font-family: 'DM Mono', monospace; font-size: 0.76rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer;
          transition: background 0.25s, color 0.25s;
        }
        .about-download:hover { background: #f0a500; color: #0a0908; }
        .facts-grid {
          display: grid; gap: 1px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 4px; overflow: hidden;
        }
        .fact-item {
          background: #0a0908; padding: 1.4rem 1.6rem;
          display: flex; align-items: flex-start; gap: 1rem;
          transition: background 0.25s;
        }
        .fact-item:hover { background: #111009; }
        .fact-icon { font-size: 1.3rem; flex-shrink: 0; margin-top: 2px; }
        .fact-label {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: #4a4540; margin-bottom: 0.3rem;
        }
        .fact-value {
          font-family: 'Lora', serif; font-size: 0.95rem;
          color: #c5bdb3;
        }
        .about-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
        .about-section.visible { opacity: 1; transform: translateY(0); }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>

      <section id="about" ref={ref} className="about-section">
        <div className="section-inner">
          <p className="section-label">About Me</p>
          <h2 className="section-title">The story so far</h2>

          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a <strong>Frontend Developer and Java Developer</strong>{" "}
                passionate about building responsive, user-friendly, and
                efficient applications. I have hands-on experience with
                React.js, Core Java, JDBC, and MySQL through real-world projects
                including a Real-Time News Application, Shop Easy E-Commerce
                Platform, and Bank Management System. I enjoy solving problems,
                learning new technologies, and creating software solutions that
                deliver value to users.
              </p>

              <p>
                When I'm not pushing pixels or debugging APIs, you'll find me
                reading about design systems, contributing to open source, or
                brewing the perfect cup of pour-over coffee.
              </p>
              <button
                className="about-download"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/Dushyant_Resume.pdf";
                  link.download = "Dushyant_Resume.pdf";
                  link.click();
                }}
              >
                ↓ Download Resume
              </button>
            </div>

            <div className="facts-grid">
              {facts.map((f) => (
                <div className="fact-item" key={f.label}>
                  <span className="fact-icon">{f.icon}</span>
                  <div>
                    <div className="fact-label">{f.label}</div>
                    <div className="fact-value">{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
