import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  navLinks, roles, heroTags, stats, aboutHeading, aboutParagraphs, aboutQuote, aboutCards, aboutExpertise, aboutExecution,
  services, featured, projects, skillGroups, contact,
} from "./data.js";

// Small SVG icons used in the footer buttons
function Icon({ name }) {
  if (name === "email")
    return (<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>);
  if (name === "user")
    return (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ color: "#2f80ed", marginRight: 8, verticalAlign: "-3px" }}><circle cx="12" cy="8" r="4.5" /><path d="M3.5 21c0-5 4-7.5 8.500-7.500S20.500 16 20.500 21z" /></svg>);
  if (name === "linkedin")
    return (<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>);
  return (<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>);
}

export default function App() {
  // ---------- Typing effect for the hero role ----------
  const [roleIndex, setRoleIndex] = useState(0); // which role is showing
  const [text, setText] = useState("");          // letters typed so far
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[roleIndex];
    let delay = deleting ? 40 : 90;
    if (!deleting && text === full) delay = 1500; // pause when the word is complete

    const timer = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      } else {
        setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  // ---------- Contact form (sends through EmailJS) ----------
  const form = useRef();
  const [emailStatus, setEmailStatus] = useState("");

  function sendEmail(e) {
    e.preventDefault();
    setEmailStatus("Sending...");

    emailjs
      .sendForm("service_wxot13c", "template_c7484et", form.current, {
        publicKey: "yyktCNDG8lVdCYiDB",
      })
      .then(() => {
        setEmailStatus("Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS failed:", error);
        setEmailStatus(`Message could not be sent: ${error.text || "Please try again."}`);
      });
  }

  // Contact info cards (left side of contact section)
  const infoCards = [
    { label: "Email", value: contact.email },
    { label: "Location", value: contact.location },
    { label: "Focus", value: "Frontend Web Development" },
    { label: "Availability", value: "Open to opportunities" },
  ];

  return (
    <div>
      {/* NAVBAR */}
      <nav className="nav">
        <a href="#home" className="brand">
          <span className="brand-icon">S</span>
          <span><strong>SABA HASSAN</strong><small>Frontend Developer</small></span>
        </a>
        <div className="links">
          {navLinks.map((l) => (
            <a key={l.id} href={"#" + l.id}>{l.label}</a>
          ))}
        </div>
        <a className="nav-btn" href="/Saba_Hassan_CV.pdf" download>Resume</a>
      </nav>

      {/* HOME */}
      <header id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <div className="tags">
              {heroTags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
            <h1>Hi, I am <span className="glow">SABA HASSAN</span></h1>
            <h2>{text}<span className="cursor">|</span></h2>
            <p>
              I build clean, responsive and user-friendly websites with HTML, CSS, JavaScript and
              React JS. From simple layouts to complete applications, I focus on writing readable
              code and creating a smooth experience for every user.
            </p>
            <div className="buttons">
              <a className="btn" href="/Saba_Hassan_CV.pdf" download>Download Resume</a>
              <a className="btn outline" href="#projects">View Projects</a>
            </div>
          </div>
          <div className="photo-wrap">
            <span className="status">Open to collaboration</span>
            <div className="ring"></div>
            <img className="photo" src="/saba.jpg" alt="Saba Hassan" />
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="label">Introduction</p>
        <h2 className="title">About Me</h2>
        <div className="two">
          <div>
            {aboutParagraphs.map((t, i) => (
              <p className="lead" key={i}>{t}</p>
            ))}
            <blockquote>{aboutQuote}</blockquote>
            <div className="mini-grid">
              <div><small>Expertise</small><p>{aboutExpertise}</p></div>
              <div><small>Execution</small><p>{aboutExecution}</p></div>
            </div>
          </div>
          <div className="about-cards">
            {aboutCards.map((c) => (
              <div className="about-card" key={c.label} style={{ borderLeftColor: c.color }}>
                <div>
                  <small style={{ color: c.color }}>{c.label}</small>
                  <strong>{c.title}</strong>
                </div>
                <span>→</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid stats">
          {stats.map((s) => (
            <div className="card" key={s.label}>
              <strong className="big">{s.value}</strong>
              <h3>{s.label}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <p className="label">What I do</p>
        <h2 className="title">Services</h2>
        <div className="grid">
          {services.map((s) => (
            <div className="card top" key={s.title} style={{ borderTopColor: s.color }}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WORKS: 3 highlighted projects with image, badge, text and tags */}
      <section id="featured" className="section">
        <p className="label">Portfolio</p>
        <h2 className="title">Featured Works</h2>
        <p className="sub">A selection of my recent projects, showing clean layouts and responsive design.</p>
        <div className="grid">
          {featured.map((p) => (
            <div className="card project" key={p.title}>
              <div className="banner">
                <img src={p.image} alt={p.title + " preview"} />
                <span className="cat">{p.category}</span>
              </div>
              <div className="body">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">
                  {p.tools.map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
                {p.link && <a className="view" href={p.link} target="_blank" rel="noreferrer">View Project ↗</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MY PROJECTS: image tiles with the title on top of the picture */}
      <section id="projects" className="section">
        <p className="label">Portfolio</p>
        <h2 className="title">My Projects</h2>
        <p className="sub">A showcase of my recent work, built to practise creativity, skill and clean code.</p>
        <div className="grid">
          {projects.map((p) => (
            <a className="tile" key={p.title} href={p.link} target="_blank" rel="noreferrer">
              <img src={p.image} alt={p.title + " preview"} />
              <span className="cat">{p.category}</span>
              <div className="tile-text">
                <h3>{p.title}</h3>
                <span>View Project ↗</span>
              </div>
            </a>
          ))}
        </div>
        <div className="buttons center">
          <a className="btn" href={contact.github + "?tab=repositories"} target="_blank" rel="noreferrer">Visit My GitHub</a>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <p className="label">Technical arsenal</p>
        <h2 className="title">Skills</h2>
        <div className="grid">
          {skillGroups.map((g) => (
            <div className="card top" key={g.title} style={{ borderTopColor: g.color }}>
              <h3>{g.title}</h3>
              <div className="chips">
                {g.items.map((s) => (
                  <span className="chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <p className="label">Contact</p>
        <h2 className="title">Let's turn your ideas into a working website.</h2>
        <p className="sub">Have a project or an idea? Send me the details and I will get back to you with a clear plan.</p>
        <div className="two">
          <div className="card light">
            <h3>Reach out directly</h3>
            <p>I enjoy working on new web development projects, exploring creative ideas. I'm always excited to take on new challenges and turn ideas into beautiful. Let's connect, share ideas, and build something amazing together!</p>
            {infoCards.map((c) => (
              <div className="info" key={c.label}>
                <small>{c.label}</small>
                <strong>{c.value}</strong>
              </div>
            ))}
          </div>
          <form ref={form} className="card light form" onSubmit={sendEmail}>
            <label>Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>Email
              <input type="email" name="email" placeholder="your@email.com" required />
            </label>
            <label>Phone no
              <input type="tel" name="phone no" placeholder="Your phone number" />
            </label>
            <label>Message
              <textarea name="message" rows="5" placeholder="Tell me about your project" required />
            </label>
            <button className="btn dark" type="submit">Send Message</button>
            {emailStatus && <p role="status" aria-live="polite">{emailStatus}</p>}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4><Icon name="user" /> About Me</h4>
            <p>Software engineering student building clean, responsive web apps with a focus on readable code and a smooth user experience.</p>
          </div>
          <div className="quick">
            <h4>Quick Links</h4>
            {navLinks.map((l) => (
              <a key={l.id} href={"#" + l.id}>{l.label}</a>
            ))}
            <a href="/Saba_Hassan_CV.pdf" download>Resume</a>
          </div>
          <div className="quick">
            <h4>Help</h4>
            <a href="#contact">Contact Me</a>
            <a href="/Saba_Hassan_CV.pdf" download>Download Resume</a>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub Profile</a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a>
          </div>
          <div>
            <h4>Connect With Me</h4>
            <div className="icons">
              <a className="icon-btn" href={"mailto:" + contact.email} aria-label="Email" title="Email"><Icon name="email" /></a>
              <a className="icon-btn" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
              <a className="icon-btn" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
            </div>
            <p className="follow">FOLLOW ME FOR UPDATES</p>
          </div>
        </div>
        <p className="copy">© 2026 SABA HASSAN. ALL RIGHTS RESERVED.</p>
      </footer>

      {/* Scroll to top button */}
      <a className="top-btn" href="#home" aria-label="Back to top">↑</a>
    </div>
  );
}
