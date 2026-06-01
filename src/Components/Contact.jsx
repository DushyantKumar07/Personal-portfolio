import { useState, useRef, useEffect } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"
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

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send — replace with your API call
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const socials = [
    {
      label: "GitHub",
      handle: "@dushyantkumar",
      href: "https://github.com/DushyantKumar07",
    },
    {
      label: "LinkedIn",
      handle: "in/dushyantkumar",
      href: "https://www.linkedin.com/in/dushyant-kumar-650521321/",
    },
    ,
    {
      label: "Email",
      handle: "hello@dushyantkumar.dev",
      href: "mailto:dushyantkumar73020@gmail.com",
    },
  ];

  return (
    <>
      <style>{`
        #contact {
          padding: 8rem 2rem;
          background: #0d0c0a;
        }
        .contact-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s, transform 0.7s; }
        .contact-section.visible { opacity: 1; transform: translateY(0); }
        .contact-layout {
          display: grid; grid-template-columns: 1fr 1.6fr; gap: 5rem; align-items: start;
        }
        .contact-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.05rem; font-style: italic; color: #7a7269;
          margin: 0 0 0.6rem;
        }
        .contact-blurb {
          font-family: 'Lora', serif; font-size: 0.95rem;
          color: #5a5349; line-height: 1.8; margin-bottom: 2.5rem;
        }
        .social-list { list-style: none; padding: 0; margin: 0; }
        .social-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: 0.9rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .social-label {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.15em; text-transform: uppercase; color: #4a4540;
        }
        .social-handle {
          font-family: 'DM Mono', monospace; font-size: 0.8rem;
          color: #c5bdb3; text-decoration: none;
          transition: color 0.25s;
        }
        .social-handle:hover { color: #f0a500; }
        .form-group { margin-bottom: 1.4rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-label {
          display: block;
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: #4a4540; margin-bottom: 0.5rem;
        }
        .form-input {
          width: 100%; background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          color: #f5f0e8; padding: 0.75rem 1rem;
          font-family: 'Lora', serif; font-size: 0.95rem;
          border-radius: 2px; outline: none;
          transition: border-color 0.25s;
          box-sizing: border-box;
        }
        .form-input:focus { border-color: rgba(240,165,0,0.4); }
        .form-input::placeholder { color: #3a3530; }
        textarea.form-input { resize: vertical; min-height: 130px; }
        .form-submit {
          width: 100%;
          background: #f0a500; color: #0a0908;
          border: none; padding: 1rem;
          font-family: 'DM Mono', monospace; font-size: 0.82rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          border-radius: 2px; cursor: pointer;
          transition: background 0.25s, opacity 0.25s;
          margin-top: 0.5rem;
        }
        .form-submit:hover { background: #ffb720; }
        .form-submit:disabled { opacity: 0.5; cursor: default; }
        .form-status {
          text-align: center; padding: 1rem;
          font-family: 'DM Mono', monospace; font-size: 0.78rem;
          letter-spacing: 0.1em;
        }
        .form-status.sent { color: #72c98f; }
        .form-status.error { color: #e87b5a; }
        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <section id="contact" ref={ref} className="contact-section">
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
            Get In Touch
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
            Let's work together
          </h2>

          <div className="contact-layout">
            <div className="contact-info">
              <h3>Open to Internship opportunities</h3>
              <p className="contact-blurb">
                Whether you have a opportunity for internship in mind, a role to
                fill, or just want to say hello — my inbox is always open. I try
                to respond within 24 hours.
              </p>
              <ul className="social-list">
                {socials.map((s) => (
                  <li className="social-item" key={s.label}>
                    <span className="social-label">{s.label}</span>
                    <a href={s.href} className="social-handle">
                      {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input
                    className="form-input"
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    className="form-input"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input
                  className="form-input"
                  name="subject"
                  required
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  className="form-input"
                  name="message"
                  required
                  placeholder="Tell me about your project or idea..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              {status === "sent" ? (
                <div className="form-status sent">
                  ✓ Message sent! I'll be in touch soon.
                </div>
              ) : (
                <button
                  className="form-submit"
                  disabled={status === "sending"}
                  type="submit"
                >
                  {status === "sending" ? "Sending…" : "Send Message →"}
                </button>
              )}
              {status === "error" && (
                <div className="form-status error">
                  Something went wrong. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
