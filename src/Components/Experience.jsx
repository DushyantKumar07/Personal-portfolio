import { useRef, useEffect } from "react";

const timeline = [
  {
    role: "Self-Driven Developer",
    company: "Self-Learning & Project Development",
    period: "2026 — Present",
    bullets: [
      "Developed real-world projects using React.js, Core Java, JDBC, and MySQL",
      "Built responsive web applications with a focus on performance and user experience",
      "Implemented database connectivity and CRUD operations using JDBC and MySQL",
      "Applied OOPs concepts, Exception Handling, and Multithreading in Java projects",
      "Continuously enhanced technical skills through hands-on project development and self-learning",
    ],
  },
  {
    role: "Frontend Development Trainee",
    company: "Ducat India (The School of AI)",
    period: "2024-2025",
    bullets: [
      "Built responsive and user-friendly web interfaces using React.js, HTML5, CSS3, and JavaScript",
      "Developed reusable React components to improve code maintainability and development efficiency",
      "Integrated REST APIs to fetch and display dynamic data in real-time applications",
      "Implemented modern UI/UX practices to enhance user engagement and accessibility",
      "Optimized application performance and ensured seamless experience across desktop and mobile devices",
    ],
  },
  {
    role: "Backend Development Trainee",
    company: "Ducat India (The School of AI)",
    period: "2025 — 2026",

    bullets: [
      "Developed database-driven applications using Core Java, JDBC, and MySQL",
      "Applied Object-Oriented Programming (OOPs) principles to build modular and maintainable code",
      "Implemented Exception Handling mechanisms for robust and reliable application behavior",
      "Utilized JDBC for efficient database connectivity and CRUD operations",
      "Worked with Multithreading concepts to understand concurrent task execution and performance optimization",
    ],
  },
];

export default function Experience() {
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

  return (
    <>
      <style>{`
        #experience {
          padding: 8rem 2rem;
          background: #0a0908;
        }
        .exp-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
        .exp-section.visible { opacity: 1; transform: translateY(0); }
        .timeline {
          position: relative; padding-left: 2rem; margin-top: 1rem;
        }
        .timeline::before {
          content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 1px;
          background: rgba(255,255,255,0.06);
        }
        .timeline-item {
          position: relative; padding: 0 0 3.5rem 2.5rem;
        }
        .timeline-item::before {
          content: ""; position: absolute; left: -4.5px; top: 6px;
          width: 8px; height: 8px; border-radius: 50%;
          background: #f0a500;
          box-shadow: 0 0 0 3px rgba(240,165,0,0.1);
        }
        .timeline-header {
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 1rem; margin-bottom: 0.5rem; flex-wrap: wrap;
        }
        .timeline-role {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem; font-weight: 700; color: #f5f0e8;
        }
        .timeline-period {
          font-family: 'DM Mono', monospace; font-size: 0.7rem;
          letter-spacing: 0.1em; color: #4a4540;
          flex-shrink: 0; margin-top: 4px;
        }
        .timeline-company-line {
          display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;
        }
        .timeline-company {
          font-family: 'DM Mono', monospace; font-size: 0.78rem;
          letter-spacing: 0.08em; color: #f0a500;
        }
        .timeline-type {
          font-family: 'DM Mono', monospace; font-size: 0.63rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #3a3530; border: 1px solid rgba(255,255,255,0.06);
          padding: 0.1rem 0.5rem; border-radius: 2px;
        }
        .timeline-bullets { list-style: none; padding: 0; margin: 0; }
        .timeline-bullets li {
          font-family: 'Lora', serif; font-size: 0.92rem;
          color: #5a5349; line-height: 1.75; padding: 0.3rem 0;
          padding-left: 1.2rem; position: relative;
        }
        .timeline-bullets li::before {
          content: "—"; position: absolute; left: 0;
          color: rgba(240,165,0,0.3);
        }
        .exp-layout {
          display: grid; grid-template-columns: 1fr 2fr; gap: 5rem; align-items: start;
        }
        .exp-sidebar h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1rem; font-style: italic; color: #7a7269;
          margin-bottom: 1.5rem;
        }
        .edu-card {
          border: 1px solid rgba(255,255,255,0.05); padding: 1.4rem;
          margin-bottom: 1rem; border-radius: 2px;
        }
        .edu-degree {
          font-family: 'Playfair Display', serif; font-size: 0.95rem;
          color: #f5f0e8; margin-bottom: 0.3rem;
        }
        .edu-school {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          color: #f0a500; letter-spacing: 0.08em; margin-bottom: 0.25rem;
        }
        .edu-year {
          font-family: 'DM Mono', monospace; font-size: 0.65rem;
          color: #3a3530;
        }
        @media (max-width: 900px) {
          .exp-layout { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>

      <section id="experience" ref={ref} className="exp-section">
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
            Experience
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
            Where I've worked
          </h2>

          <div className="exp-layout">
            <div className="exp-sidebar">
              <h3>Education</h3>
              <div className="edu-card">
                <div className="edu-degree">MCA</div>
                <div className="edu-school">Shri Venkateshwara University</div>
                <div className="edu-year">2023 — 2025</div>
              </div>
              <div className="edu-card">
                <div className="edu-degree">It Coaching</div>
                <div className="edu-school">Ducat India The School of AI</div>
                <div className="edu-year">2024-2026</div>
              </div>
            </div>

            <div className="timeline">
              {timeline.map((item) => (
                <div className="timeline-item" key={item.company + item.period}>
                  <div className="timeline-header">
                    <div className="timeline-role">{item.role}</div>
                    <div className="timeline-period">{item.period}</div>
                  </div>
                  <div className="timeline-company-line">
                    <span className="timeline-company">{item.company}</span>
                    <span className="timeline-type">{item.type}</span>
                  </div>
                  <ul className="timeline-bullets">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
