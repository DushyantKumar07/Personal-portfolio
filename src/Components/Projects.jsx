import { useState, useRef, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Real-Time-News Aplication",
    category: "Personal",
    desc: "Real-Time News Application is a responsive web application built using React.js that delivers the latest news from various categories in real time through API integration. The application allows users to explore news by category, view detailed articles, and stay updated with current events through a clean and user-friendly interface. It demonstrates my skills in React.js, API handling, state management, and responsive web design.",
    stack: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    color: "#f0a500",
    year: "2025",
    link: "https://github.com/DushyantKumar07",
    github: "https://github.com/DushyantKumar07",
    featured: true,
  },
  {
    id: 2,
    title: "Shop Easy (An E-Commerce Website)",
    category: "Coaching",
    desc: "Shop Easy is a responsive e-commerce web application developed using React.js to provide a smooth and user-friendly online shopping experience. The platform allows users to browse products, explore different categories, and view product details through an intuitive interface. Designed with a modern and responsive layout, Shop Easy focuses on delivering a seamless user experience across all devices while demonstrating my skills in React.js, component-based architecture, state management, and frontend development.",
    stack: ["React", "JavaScript", "BootStrap", "HTML5", "CSS3"],
    color: "#60a8dc",
    year: "2025",
    link: "https://github.com/DushyantKumar07",
    github: "https://github.com/DushyantKumar07",
    featured: true,
  },
  {
    id: 3,
    title: "Bank Managment System",
    category: "University",
    desc: "Bank Management System is a desktop-based application developed using Core Java, JDBC, and MySQL to simulate essential banking operations. The system enables users to create accounts, securely log in, deposit and withdraw funds, check account balances, and manage transactions efficiently. By integrating Java with a MySQL database through JDBC, the application ensures reliable data storage and retrieval while providing a structured and user-friendly banking experience. This project highlights my understanding of object-oriented programming, database connectivity, SQL operations, and real-world application development.",
    stack: ["Core Java", "JDBC", "OOPs", "MySQL", "Exception handling"],
    color: "#72c98f",
    year: "2023",
    link: "https://github.com/DushyantKumar07",
    github: "https://github.com/DushyantKumar07",
    featured: false,
  },
];

const categories = ["All", "University", "Coaching", "Personal"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ref.current?.classList.add("visible");
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <style>{`
        #projects {
          padding: 8rem 2rem;
          background: #0d0c0a;
        }
        .projects-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
        .projects-section.visible { opacity: 1; transform: translateY(0); }
        .filter-bar {
          display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 3rem;
        }
        .filter-btn {
          background: none; border: 1px solid rgba(255,255,255,0.07);
          color: #5a5349; padding: 0.4rem 1.1rem;
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer;
          transition: all 0.2s;
        }
        .filter-btn:hover { color: #f5f0e8; border-color: rgba(255,255,255,0.2); }
        .filter-btn.active { color: #f0a500; border-color: #f0a500; }
        .projects-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
          background: rgba(255,255,255,0.04);
        }
        .project-card {
          background: #0a0908; padding: 2rem;
          transition: background 0.3s; cursor: pointer;
          position: relative; overflow: hidden;
          display: flex; flex-direction: column;
        }
        .project-card::before {
          content: ""; position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: var(--accent); transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .project-card:hover { background: #0f0e0c; }
        .project-card:hover::before { transform: scaleX(1); }
        .project-meta {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 1.2rem;
        }
        .project-cat {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--accent);
        }
        .project-year {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          color: #3a3530;
        }
        .project-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.35rem; font-weight: 700;
          color: #f5f0e8; margin-bottom: 0.8rem;
          transition: color 0.25s;
        }
        .project-card:hover .project-title { color: var(--accent); }
        .project-desc {
          font-family: 'Lora', serif; font-size: 0.9rem;
          color: #5a5349; line-height: 1.75; flex: 1;
          margin-bottom: 1.4rem;
        }
        .project-stack {
          display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.4rem;
        }
        .stack-tag {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          letter-spacing: 0.05em; color: #4a4540;
          border: 1px solid rgba(255,255,255,0.06);
          padding: 0.2rem 0.6rem; border-radius: 2px;
        }
        .project-links {
          display: flex; gap: 1rem;
        }
        .project-link {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          letter-spacing: 0.1em; text-transform: uppercase;
          text-decoration: none; color: #4a4540;
          display: flex; align-items: center; gap: 0.4rem;
          transition: color 0.25s;
        }
        .project-link:hover { color: var(--accent); }
        .featured-badge {
          font-family: 'DM Mono', monospace; font-size: 0.6rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          background: rgba(240,165,0,0.1); color: #f0a500;
          padding: 0.15rem 0.5rem; border-radius: 2px;
          margin-left: 0.5rem; vertical-align: middle;
        }
        @media (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) { .projects-grid { grid-template-columns: 1fr; } }
      `}</style>

      <section id="projects" ref={ref} className="projects-section">
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#f0a500",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            Selected Work
            <span
              style={{
                flex: "0 0 40px",
                height: 1,
                background: "#f0a500",
                display: "block",
              }}
            />
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              color: "#f5f0e8",
              margin: "0 0 2rem",
            }}
          >
            Things I've built
          </h2>

          <div className="filter-bar">
            {categories.map((c) => (
              <button
                key={c}
                className={`filter-btn${filter === c ? " active" : ""}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((p) => (
              <div
                className="project-card"
                key={p.id}
                style={{ "--accent": p.color }}
              >
                <div className="project-meta">
                  <span className="project-cat">{p.category}</span>
                  <span className="project-year">{p.year}</span>
                </div>
                <div className="project-title">
                  {p.title}
                  {p.featured && (
                    <span className="featured-badge">Featured</span>
                  )}
                </div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span className="stack-tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.github} className="project-link">
                    ⌥ GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
