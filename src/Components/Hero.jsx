import { useEffect, useRef } from "react";

export default function Hero() {
  const cursorRef = useRef(null);

  useEffect(() => {
    let idx = 0;
    const roles = [
      "Java Developer",
      "Frontend Developer",
      "Open to Internship",
      "Problem Solver",
    ];
    let charIdx = 0;
    let deleting = false;
    const el = cursorRef.current;
    if (!el) return;

    const type = () => {
      const current = roles[idx % roles.length];
      if (!deleting) {
        el.textContent = current.slice(0, ++charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          idx++;
        }
      }
      setTimeout(type, deleting ? 55 : 90);
    };
    const t = setTimeout(type, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <style>{`
        #hero {
          min-height: 100vh;
          display: flex; align-items: center;
          position: relative; overflow: hidden;
          padding: 0 2rem;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
          background: radial-gradient(ellipse 60% 50% at 70% 50%, rgba(240,165,0,0.07) 0%, transparent 70%),
                      radial-gradient(ellipse 40% 60% at 20% 80%, rgba(240,100,0,0.04) 0%, transparent 60%);
        }
        .hero-grid {
          position: absolute; inset: 0; z-index: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
        }
        .hero-inner {
          max-width: 1200px; margin: 0 auto; width: 100%;
          position: relative; z-index: 1;
          padding-top: 80px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
        }
        .hero-tag {
          font-family: 'DM Mono', monospace; font-size: 0.75rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: #f0a500; margin-bottom: 1.2rem;
          opacity: 0; animation: fadeUp 0.6s 0.2s forwards;
        }
        .hero-tag::before { content: "— "; }
        .hero-name {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 6vw, 5.5rem);
          font-weight: 700; line-height: 1.05;
          color: #f5f0e8; margin: 0 0 0.3rem;
          opacity: 0; animation: fadeUp 0.6s 0.35s forwards;
        }
        .hero-role-line {
          display: flex; align-items: center; gap: 0.5rem;
          font-family: 'DM Mono', monospace; font-size: 1.1rem;
          color: #a89f94; margin-bottom: 1.8rem;
          opacity: 0; animation: fadeUp 0.6s 0.5s forwards;
          min-height: 1.6em;
        }
        .hero-cursor {
          color: #f0a500; font-weight: 300;
        }
        .blink {
          display: inline-block; width: 2px; height: 1.1em;
          background: #f0a500; margin-left: 2px;
          animation: blink 1s step-end infinite;
          vertical-align: middle;
        }
        @keyframes blink { 50% { opacity: 0; } }
        .hero-desc {
          font-family: 'Lora', serif; font-size: 1.05rem;
          color: #7a7269; line-height: 1.85;
          max-width: 440px; margin-bottom: 2.5rem;
          opacity: 0; animation: fadeUp 0.6s 0.65s forwards;
        }
        .hero-actions {
          display: flex; gap: 1rem; flex-wrap: wrap;
          opacity: 0; animation: fadeUp 0.6s 0.8s forwards;
        }
        .btn-primary {
          background: #f0a500; color: #0a0908;
          border: none; padding: 0.8rem 2rem;
          font-family: 'DM Mono', monospace; font-size: 0.8rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer;
          transition: background 0.25s, transform 0.2s;
        }
        .btn-primary:hover { background: #ffb720; transform: translateY(-2px); }
        .btn-outline {
          background: none; color: #f5f0e8;
          border: 1px solid rgba(245,240,232,0.2); padding: 0.8rem 2rem;
          font-family: 'DM Mono', monospace; font-size: 0.8rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer;
          transition: border-color 0.25s, color 0.25s, transform 0.2s;
        }
        .btn-outline:hover { border-color: #f0a500; color: #f0a500; transform: translateY(-2px); }
        .hero-stats {
          display: flex; gap: 3rem; margin-top: 3.5rem;
          opacity: 0; animation: fadeUp 0.6s 1s forwards;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem; font-weight: 700;
          color: #f5f0e8; line-height: 1;
        }
        .stat-num span { color: #f0a500; }
        .stat-label {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #5a5349; margin-top: 0.3rem;
        }
        .hero-visual {
          display: flex; align-items: center; justify-content: center;
          opacity: 0; animation: fadeIn 1s 0.5s forwards;
        }
        .avatar-ring {
          width: 340px; height: 340px; border-radius: 50%;
          border: 1px solid rgba(240,165,0,0.2);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          animation: spin 20s linear infinite;
        }
        .avatar-ring::before, .avatar-ring::after {
          content: "";
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(240,165,0,0.08);
        }
        .avatar-ring::before { inset: -20px; }
        .avatar-ring::after { inset: -40px; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .avatar-inner {
          width: 290px; height: 290px; border-radius: 50%;
          overflow: hidden;
          animation: spin 20s linear infinite reverse;
          background: linear-gradient(135deg, #1a1710 0%, #2a2318 50%, #1a1710 100%);
          border: 2px solid rgba(240,165,0,0.15);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Playfair Display', serif;
          font-size: 7rem; font-weight: 700;
          color: rgba(240,165,0,0.3);
          letter-spacing: -4px;
        }
        .orbit-dot {
          position: absolute; width: 8px; height: 8px;
          background: #f0a500; border-radius: 50%;
        }
        .orbit-dot:nth-child(1) { top: -4px; left: 50%; transform: translateX(-50%); }
        .orbit-dot:nth-child(2) { bottom: -4px; left: 50%; transform: translateX(-50%); }
        .orbit-dot:nth-child(3) { left: -4px; top: 50%; transform: translateY(-50%); }
        .orbit-dot:nth-child(4) { right: -4px; top: 50%; transform: translateY(-50%); }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn { to { opacity: 1; } }
        .scroll-hint {
          position: absolute; bottom: 2.5rem; left: 50%;
          transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          opacity: 0; animation: fadeIn 1s 1.5s forwards;
          cursor: pointer;
        }
        .scroll-hint span {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.2em; text-transform: uppercase; color: #4a4540;
        }
        .scroll-line {
          width: 1px; height: 40px;
          background: linear-gradient(to bottom, #f0a500, transparent);
          animation: scrollDown 1.5s ease-in-out infinite;
        }
        @keyframes scrollDown {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
          .hero-visual { order: -1; }
          .avatar-ring { width: 220px; height: 220px; }
          .avatar-inner { width: 186px; height: 186px; font-size: 4rem; }
          .hero-actions { justify-content: center; }
          .hero-stats { justify-content: center; }
          .hero-desc { margin: 0 auto 2.5rem; }
        }
      `}</style>

      <section id="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />

        <div className="hero-inner">
          <div>
            <p className="hero-tag">Available for full time Internship</p>
            <h1 className="hero-name">
              Dushyant
              <br />
              Kumar
            </h1>
            <div className="hero-role-line">
              <span ref={cursorRef} className="hero-cursor"></span>
              <span className="blink" />
            </div>
            <p className="hero-desc">
              Aspiring Software Developer with strong skills in React.js, Core
              Java, JDBC, and MySQL. Seeking opportunities to contribute to
              innovative projects while enhancing my technical expertise and
              problem-solving abilities.
            </p>
            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View My Work
              </button>
              <button
                className="btn-outline"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Let's Talk
              </button>
            </div>
            <div className="hero-stats">
              <div>
                <div className="stat-num">
                  0<span>+</span>
                </div>
                <div className="stat-label">Experience (Fresher)</div>
              </div>
              <div>
                <div className="stat-num">
                  2<span>+</span>
                </div>
                <div className="stat-label">Projects</div>
              </div>
              <div>
                {/* <div className="stat-num">
                  20<span>+</span>
                </div>
                <div className="stat-label">Clients</div> */}
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="avatar-ring">
              <div className="orbit-dot" />
              <div className="orbit-dot" />
              <div className="orbit-dot" />
              <div className="orbit-dot" />
              <div className="avatar-inner">
                <img src="./photo_480x672.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>

        <div
          className="scroll-hint"
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>
    </>
  );
}
