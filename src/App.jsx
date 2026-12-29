import React, { useEffect, useState } from "react";

import {
  personalInfo,
  aboutMe,
  skills,
  projects,
  education,
  certifications,
  achievements
} from "./data";

import { getCurrentYear } from "./script";

import "./App.css";
import profileImg from "./assets/profile.jpg";

// Clean inline SVG icons (no extra packages needed)
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 140;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <a href="#home" className="logo">
        Shanti<span>.</span>
      </a>

      <div className="nav-links">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? "active" : ""}
            onClick={() => setActiveSection(item.id)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>{personalInfo.name}</span>
        </h1>

        <h2>{personalInfo.role}</h2>

        <h3>{personalInfo.subtitle}</h3>

        <p className="hero-description">
          I enjoy building web applications, exploring data, and developing
          practical technology solutions. I am always interested in learning
          and improving my skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            Explore My Work
          </a>

          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-pill"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>

          <a href={`tel:${personalInfo.phone}`} className="social-pill">
            <PhoneIcon />
            <span>+91 {personalInfo.phone}</span>
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-frame">
          <img
            src={profileImg}
            alt="Shanti Ghosh"
            className="profile-image"
          />
        </div>

        <div className="image-decoration"></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <p className="section-label">GET TO KNOW ME</p>
      <h2>About Me</h2>

      <div className="about-container">
        <p>{aboutMe}</p>

        <div className="about-highlight">
          <h3>My Career Goal</h3>
          <p>
            To grow as a software developer while continuously improving my
            knowledge of web development and data analysis.
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section alternate-section" id="skills">
      <p className="section-label">MY TECHNICAL EXPERTISE</p>
      <h2>Technical Skills</h2>

      <div className="skills-container">
        {skills.map((group, index) => (
          <div className="skill-group" key={index}>
            <h3>{group.category}</h3>

            <div className="skill-list">
              {group.items.map((skill, skillIndex) => (
                <span className="skill-item" key={skillIndex}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-label">WHAT I HAVE BUILT</p>
      <h2>Featured Projects</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            {project.image && (
              <div className="project-image-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              </div>
            )}

            <div className="project-body">
              <div className="project-top">
                <span className="project-number">0{project.id}</span>
                <span className="project-status">{project.status}</span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="technology-list">
                {project.technologies.map((technology, index) => (
                  <span key={index}>{technology}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <GitHubIcon />
                <span>View on GitHub ↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section alternate-section" id="education">
      <p className="section-label">MY ACADEMIC JOURNEY</p>
      <h2>Education</h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span>{item.year}</span>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <p>{item.result}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <p className="section-label">LEARNING AND ACHIEVEMENTS</p>
      <h2>Training & Certifications</h2>

      <div className="certificates-container">
        {certifications.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            {certificate.duration && (
              <div className="certificate-top">
                <span className="certificate-duration">
                  {certificate.duration}
                </span>
              </div>
            )}

            <h3>{certificate.title}</h3>
            <p className="certificate-org">{certificate.organization}</p>
          </div>
        ))}
      </div>

      <div className="achievement-card">
        <div className="achievement-badge">★</div>
        <div className="achievement-content">
          <span className="achievement-label">LEADERSHIP & RECOGNITION</span>
          <h3>Achievements</h3>
          <div className="achievement-list">
            {achievements.map((achievement, index) => (
              <span className="achievement-pill" key={index}>
                {achievement}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <p className="section-label">LET'S CONNECT</p>
      <h2>Let's Work Together</h2>

      <p>
        I am interested in software development and data-related opportunities.
        Feel free to reach out.
      </p>

      <div className="contact-container">
        <a href={`mailto:${personalInfo.email}`}>
          <MailIcon />
          <span>{personalInfo.email}</span>
        </a>

        <a href={`tel:${personalInfo.phone}`}>
          <PhoneIcon />
          <span>+91 {personalInfo.phone}</span>
        </a>

        <a href={personalInfo.github} target="_blank" rel="noreferrer">
          <GitHubIcon />
          <span>GitHub ↗</span>
        </a>

        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
          <LinkedInIcon />
          <span>LinkedIn ↗</span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {getCurrentYear()} {personalInfo.name}. All rights reserved.
      </p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

function App() {
  return (
    <div className="portfolio">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;