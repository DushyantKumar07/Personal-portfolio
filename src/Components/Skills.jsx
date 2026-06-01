import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 80 },
      { name: "JavaScript", level: 90 },
      { name: "CSS / Bootstrap", level: 90 },
      { name: "HTML5", level: 95 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Core Java", level: 90 },
      { name: "OOPs", level: 80 },
      { name: "MySQL", level: 65 },
      { name: "JDBC", level: 67 },
    ],
  },
  {
    category: "Text Editor & Tools",
    skills: [
      { name: "VS Code", level: 90 },
      { name: "Intellij Idea", level: 70 },
      { name: "Git & GitHub", level: 95 },
    ],
  },
];

const techBadges = [
  "Node.Js",
  "Spring Boot",
  "TypeScript",
  "Tailwind CSS",
  "MicroServices",
  "HyberNet",
];

export default function Skills() {
  const ref = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ref.current?.classList.add("visible");
          barsRef.current.forEach((bar, i) => {
            if (bar) {
              setTimeout(() => {
                bar.style.width = bar.dataset.level + "%";
              }, i * 80);
            }
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  let barIdx = 0;

  return (
    <>
      <style>{`
        #skills {
          padding: 8rem 2rem;
          background: #0a0908;
        }
        .skills-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
        .skills-section.visible { opacity: 1; transform: translateY(0); }
        .skills-groups {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem;
          margin-bottom: 5rem;
        }
        .skill-group-title {
          font-family: 'Playfair Display', serif; font-size: 1.1rem;
          font-style: italic; color: #f0a500;
          margin-bottom: 1.8rem; padding-bottom: 0.8rem;
          border-bottom: 1px solid rgba(240,165,0,0.15);
        }
        .skill-item { margin-bottom: 1.4rem; }
        .skill-meta {
          display: flex; justify-content: space-between; align-items: baseline;
          margin-bottom: 0.5rem;
        }
        .skill-name {
          font-family: 'DM Mono', monospace; font-size: 0.78rem;
          color: #c5bdb3; letter-spacing: 0.05em;
        }
        .skill-pct {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          color: #4a4540;
        }
        .skill-track {
          height: 2px; background: rgba(255,255,255,0.06); border-radius: 1px;
        }
        .skill-bar {
          height: 100%; width: 0; border-radius: 1px;
          background: linear-gradient(90deg, #f0a500, #ffcc55);
          transition: width 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .tech-cloud {
          text-align: center;
        }
        .tech-cloud-label {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          letter-spacing: 0.2em; text-transform: uppercase;
          color: #4a4540; margin-bottom: 1.5rem;
        }
        .tech-badges {
          display: flex; flex-wrap: wrap; gap: 0.6rem; justify-content: center;
        }
        .tech-badge {
          font-family: 'DM Mono', monospace; font-size: 0.73rem;
          letter-spacing: 0.08em;
          color: #7a7269; border: 1px solid rgba(255,255,255,0.07);
          padding: 0.35rem 0.85rem; border-radius: 2px;
          transition: color 0.25s, border-color 0.25s;
          cursor: default;
        }
        .tech-badge:hover { color: #f0a500; border-color: rgba(240,165,0,0.3); }
        @media (max-width: 900px) {
          .skills-groups { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>

      <section id="skills" ref={ref} className="skills-section">
        <div
          className="section-inner"
          style={{ maxWidth: 1200, margin: "0 auto" }}
        >
          <p
            className="section-label"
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
            Skills & Stack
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
              margin: "0 0 3rem",
            }}
          >
            What I work with
          </h2>

          <div className="skills-groups">
            {skillGroups.map((group) => (
              <div key={group.category}>
                <div className="skill-group-title">{group.category}</div>
                {group.skills.map((skill) => {
                  const idx = barIdx++;
                  return (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-meta">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-pct">{skill.level}%</span>
                      </div>
                      <div className="skill-track">
                        <div
                          className="skill-bar"
                          data-level={skill.level}
                          ref={(el) => {
                            barsRef.current[idx] = el;
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="tech-cloud">
            <p className="tech-cloud-label">Also familiar with</p>
            <div className="tech-badges">
              {techBadges.map((t) => (
                <span className="tech-badge" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
