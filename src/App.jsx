import { useEffect, useMemo, useState } from "react";
import {
  profile,
  aboutData,
  skillsSectionData,
  projectsSectionData,
  cvData,
  contactSectionData,
} from "./data/portfolioData";
import "./App.css";

function SocialIcon({ type }) {
  switch (type) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M12 .5A12 12 0 0 0 0 12.6c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.6 12 0 0 0 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46a2.48 2.48 0 0 0-.02-4.96ZM3 9.75h4v11.25H3V9.75Zm6.75 0h3.83v1.54h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.92 1.3-1.92 2.64V21h-4V9.75Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M21.9 4.6c.3-1.3-.9-2.3-2.1-1.8L2.7 9.5c-1.3.5-1.3 2.4.1 2.8l4.4 1.4 10.2-6.4c.5-.3 1 .3.6.7l-8.3 7.5-.3 4.6c.5 0 .8-.2 1.1-.5l2.2-2.1 4.5 3.3c.8.5 1.9.1 2.1-.9l2.6-15.3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
  }
}

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [imgError, setImgError] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [activeSkillCat, setActiveSkillCat] = useState("All");
  const [activeProjectCat, setActiveProjectCat] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = ["home", "about", "skills", "projects", "cv", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handlePrintCv = () => {
    window.print();
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const filteredSkills = useMemo(() => {
    if (activeSkillCat === "All") return skillsSectionData.items;
    return skillsSectionData.items.filter(
      (item) => item.category === activeSkillCat
    );
  }, [activeSkillCat]);

  const filteredProjects = useMemo(() => {
    if (activeProjectCat === "All") return projectsSectionData.items;
    return projectsSectionData.items.filter(
      (proj) => proj.filterCategory === activeProjectCat
    );
  }, [activeProjectCat]);

  return (
    <div className="page">
      {/* Top Navbar */}
      <header className="topbar">
        <div className="container topbar-inner">
          <a
            href="#home"
            className="brand-box"
            onClick={() => setActiveNav("home")}
          >
            <span className="brand-badge">
              {profile.name.charAt(0).toUpperCase()}
            </span>
            <span className="brand-text-wrap">
              <span className="brand-title">{profile.brandTitle}</span>
              <span className="brand-sub">{profile.brandSub}</span>
            </span>
          </a>

          <nav className="nav-pill" aria-label="Main navigation">
            <a
              href="#home"
              className={`nav-link ${activeNav === "home" ? "active" : ""}`}
              onClick={() => setActiveNav("home")}
            >
              Home
            </a>
            <a
              href="#about"
              className={`nav-link ${activeNav === "about" ? "active" : ""}`}
              onClick={() => setActiveNav("about")}
            >
              About
            </a>
            <a
              href="#skills"
              className={`nav-link ${activeNav === "skills" ? "active" : ""}`}
              onClick={() => setActiveNav("skills")}
            >
              Skills
            </a>
            <a
              href="#projects"
              className={`nav-link ${activeNav === "projects" ? "active" : ""}`}
              onClick={() => setActiveNav("projects")}
            >
              Projects
            </a>
            <a
              href="#cv"
              className={`nav-link ${activeNav === "cv" ? "active" : ""}`}
              onClick={() => setActiveNav("cv")}
            >
              CV
            </a>
            <a
              href="#contact"
              className={`nav-link ${activeNav === "contact" ? "active" : ""}`}
              onClick={() => setActiveNav("contact")}
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <main>
        {/* Home Section */}
        <section id="home" className="hero container">
          <div className="hero-grid">
            <div className="hero-left">
              <div className="status-pill">
                <span className="status-dot" />
                <span>{profile.badgeText}</span>
              </div>

              <h1 className="hero-heading">
                <span className="hero-line-1">{profile.greeting}</span>
                <span className="hero-line-2">
                  <span className="violet-accent">{profile.headlineName}</span>{" "}
                  <span className="strong-white">{profile.headlineRole}</span>
                </span>
              </h1>

              <p className="hero-subrole">{profile.subRole}</p>

              <p className="hero-bio">
                {profile.bioParts.map((part, i) =>
                  part.highlight ? (
                    <strong key={i} className="bio-highlight">
                      {part.text}
                    </strong>
                  ) : (
                    <span key={i}>{part.text}</span>
                  )
                )}
              </p>

              <div className="mini-cards">
                {profile.miniCards.map((card) => (
                  <div key={card.id} className="mini-card">
                    <span className="mini-icon" aria-hidden="true">
                      {card.icon}
                    </span>
                    <h3>{card.title}</h3>
                    <p>{card.stack}</p>
                  </div>
                ))}
              </div>

              <div className="hero-cta-row">
                <a href="#projects" className="btn-hero-primary">
                  View Projects
                </a>
                <a href="#cv" className="btn-hero-secondary">
                  View CV
                </a>
              </div>

              <div className="social-pill-row">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill pill-github"
                >
                  <SocialIcon type="github" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill pill-linkedin"
                >
                  <SocialIcon type="linkedin" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill pill-telegram"
                >
                  <SocialIcon type="telegram" />
                  <span>Telegram</span>
                </a>
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill pill-instagram"
                >
                  <SocialIcon type="instagram" />
                  <span>Instagram</span>
                </a>
              </div>

              <div className="social-pill-row secondary-row">
                <a
                  href={`mailto:${profile.email}`}
                  className="social-pill pill-email"
                >
                  <SocialIcon type="email" />
                  <span>Email</span>
                </a>
                <a href="#contact" className="social-pill pill-contact">
                  <SocialIcon type="chat" />
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            <div className="hero-right">
              <div className="avatar-halo">
                <div className="avatar-circle">
                  {!imgError ? (
                    <img
                      src={profile.avatarUrl}
                      alt={profile.avatarAlt}
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="avatar-fallback">
                      <span>{profile.name.charAt(0).toUpperCase()}</span>
                      <small>Add public/profile.jpg</small>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="container section about-section">
          <div className="about-header-block">
            <h2 className="about-main-heading">{aboutData.heading}</h2>
            <span className="about-underline" />
          </div>

          <div className="about-hero-center">
            <h3 className="about-person-name">{aboutData.fullName}</h3>
            <p className="about-person-role">{aboutData.roleTitle}</p>

            <div className="about-badges-row">
              {aboutData.badges.map((b, idx) => (
                <span
                  key={idx}
                  className={`about-info-badge badge-${b.tone}`}
                >
                  <span>{b.icon}</span>
                  <span>{b.text}</span>
                </span>
              ))}
            </div>

            <p className="about-center-bio">
              {aboutData.summaryParts.map((part, i) =>
                part.highlight ? (
                  <strong key={i} className="bio-highlight">
                    {part.text}
                  </strong>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </div>

          <div className="about-subblock">
            <h3 className="about-subtitle">
              <span className="sub-icon" aria-hidden="true">💎</span>
              <span>Core Values</span>
            </h3>

            <div className="core-values-grid">
              {aboutData.coreValues.map((val) => (
                <div key={val.id} className="value-card">
                  {val.isBadge ? (
                    <div className="et-badge">{val.badgeText}</div>
                  ) : (
                    <div className="value-emoji" aria-hidden="true">{val.icon}</div>
                  )}
                  <h4>{val.title}</h4>
                  <p>{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about-subblock">
            <h3 className="about-subtitle">
              <span className="sub-icon" aria-hidden="true">📅</span>
              <span>{aboutData.journeyTitle}</span>
            </h3>

            <div className="timeline-wrap">
              <div className="timeline-center-line" />
              {aboutData.journeyItems.map((item) => (
                <div
                  key={item.id}
                  className={`timeline-row timeline-${item.side}`}
                >
                  <div className="timeline-card">
                    <div className="timeline-top-row">
                      <span className={`time-pill pill-${item.badgeTone}`}>
                        <span aria-hidden="true">{item.icon}</span>
                        <span>{item.period}</span>
                      </span>
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <span className="timeline-dot" />
                </div>
              ))}
            </div>
          </div>

          <div className="about-subblock">
            <div className="tech-box-card">
              <h3 className="about-subtitle tech-box-title">
                <span className="sub-icon" aria-hidden="true">🛠️</span>
                <span>{aboutData.techSectionTitle}</span>
              </h3>

              <div className="tech-chips-wrap">
                {aboutData.techChips.map((chip) => (
                  <span key={chip} className="tech-chip-item">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-subblock">
            <a href={aboutData.ctaBanner.href} className="cta-purple-banner">
              <h3>{aboutData.ctaBanner.title}</h3>
              <p>{aboutData.ctaBanner.subtitle}</p>
            </a>
          </div>
        </section>

        {/* Skills & Expertise Section */}
        <section id="skills" className="container section skills-section">
          <div className="about-header-block">
            <h2 className="about-main-heading">{skillsSectionData.heading}</h2>
            <span className="about-underline" />
            <p className="muted skills-subtitle">{skillsSectionData.subtitle}</p>
          </div>

          <div className="skill-filter-row" role="tablist" aria-label="Skill categories">
            {skillsSectionData.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeSkillCat === cat}
                className={`skill-filter-btn ${activeSkillCat === cat ? "is-active" : ""}`}
                onClick={() => setActiveSkillCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="skills-cards-grid">
            {filteredSkills.map((skill) => (
              <div key={skill.id} className="skill-meter-card">
                <div className="skill-card-top">
                  <div className="skill-card-left">
                    <span
                      className="skill-icon-box"
                      style={{ backgroundColor: skill.iconBg }}
                      aria-hidden="true"
                    >
                      {skill.icon}
                    </span>
                    <div className="skill-name-group">
                      <h3>{skill.name}</h3>
                      <span className="skill-cat-label">
                        {skill.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <span
                    className="skill-percent"
                    style={{ color: skill.barColor }}
                  >
                    {skill.level}%
                  </span>
                </div>

                <div className="skill-track">
                  <div
                    className="skill-fill"
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.barColor,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="skills-stats-grid">
            {skillsSectionData.stats.map((stat) => (
              <div key={stat.label} className="stat-box-card">
                <div className="stat-number" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="stat-caption">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="about-subblock">
            <a
              href={skillsSectionData.wantToWorkBanner.href}
              className="cta-purple-banner"
            >
              <h3>{skillsSectionData.wantToWorkBanner.title}</h3>
              <p>{skillsSectionData.wantToWorkBanner.subtitle}</p>
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="container section projects-showcase">
          <div className="about-header-block">
            <h2 className="about-main-heading">{projectsSectionData.heading}</h2>
            <span className="about-underline" />
            <p className="muted skills-subtitle">{projectsSectionData.subtitle}</p>
          </div>

          <div className="projects-stats-grid">
            {projectsSectionData.stats.map((stat) => (
              <div key={stat.label} className="stat-box-card">
                <div className="stat-number" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="stat-caption">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="skill-filter-row" role="tablist" aria-label="Project categories">
            {projectsSectionData.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeProjectCat === cat}
                className={`skill-filter-btn ${activeProjectCat === cat ? "is-active" : ""}`}
                onClick={() => setActiveProjectCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid-2col">
            {filteredProjects.map((proj) => (
              <article key={proj.id} className="proj-showcase-card">
                <div
                  className="proj-top-bar"
                  style={{ background: proj.topGradient }}
                />

                <div className="proj-card-body">
                  <div className="proj-card-header">
                    <span
                      className="proj-icon-square"
                      style={{ backgroundColor: proj.iconBg }}
                      aria-hidden="true"
                    >
                      {proj.icon}
                    </span>

                    <div className="proj-badges-col">
                      <span className={`proj-status-badge status-${proj.statusTone}`}>
                        {proj.status}
                      </span>
                      <span className="proj-cat-sub">{proj.categoryTag}</span>
                    </div>
                  </div>

                  <h3 className="proj-card-title">{proj.title}</h3>
                  <p className="proj-card-desc">{proj.description}</p>

                  <div className="proj-tech-pills">
                    {proj.tech.map((t) => (
                      <span key={t} className="proj-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="proj-card-footer">
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="proj-code-link"
                    >
                      <SocialIcon type="github" />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="about-subblock">
            <a
              href={projectsSectionData.haveProjectBanner.href}
              className="cta-purple-banner"
            >
              <h3>{projectsSectionData.haveProjectBanner.title}</h3>
              <p>{projectsSectionData.haveProjectBanner.subtitle}</p>
            </a>
          </div>
        </section>

        {/* Curriculum Vitae Section */}
        <section id="cv" className="container section cv-section">
          <div className="cv-top-header">
            <div>
              <h2 className="about-main-heading">{cvData.heading}</h2>
              <span className="about-underline" />
            </div>

            <button
              type="button"
              onClick={handlePrintCv}
              className="cv-download-btn"
            >
              <span aria-hidden="true">⬇️</span>
              <span>{cvData.downloadLabel}</span>
            </button>
          </div>

          <div className="cv-sheet-card">
            <div className="cv-block cv-divider">
              <h3 className="cv-candidate-name">{cvData.fullName}</h3>
              <p className="cv-role-title">{cvData.roleLine}</p>
              <p className="cv-meta-line">{cvData.degreeLine}</p>
              <p className="cv-meta-line">{cvData.graduationLine}</p>

              <div className="cv-contact-grid">
                {cvData.contacts.map((c, idx) => (
                  <div key={idx} className="cv-contact-item">
                    <span
                      className="cv-contact-icon"
                      style={{ backgroundColor: c.iconBg }}
                      aria-hidden="true"
                    >
                      {c.icon}
                    </span>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                        className="cv-contact-text cv-contact-link"
                      >
                        {c.text}
                      </a>
                    ) : (
                      <span className="cv-contact-text">{c.text}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">PROFILE</h4>
              <p className="cv-profile-copy">{cvData.profileText}</p>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">EDUCATION</h4>
              <div className="cv-edu-row">
                <span className="cv-edu-badge" aria-hidden="true">
                  {cvData.education.icon}
                </span>
                <div>
                  <h5 className="cv-edu-title">{cvData.education.degree}</h5>
                  <p className="cv-edu-sub">{cvData.education.institution}</p>
                  <p className="cv-edu-focus">{cvData.education.focus}</p>
                </div>
              </div>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">TECHNICAL SKILLS</h4>
              <div className="cv-skills-2col">
                {cvData.technicalSkills.map((group) => (
                  <div key={group.group} className="cv-skill-group">
                    <h5>{group.group}</h5>
                    <div className="cv-skill-pills">
                      {group.skills.map((sk) => (
                        <span key={sk} className="cv-skill-pill">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">EXPERIENCE</h4>
              <div className="cv-exp-list">
                {cvData.experience.map((exp) => (
                  <div key={exp.id} className="cv-exp-item">
                    <div className="cv-exp-head">
                      <div>
                        <h5>{exp.role}</h5>
                        <p className="cv-exp-org">{exp.org}</p>
                      </div>
                      <span className="cv-period-pill">{exp.period}</span>
                    </div>
                    <ul className="cv-bullets">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">KEY PROJECTS</h4>
              <div className="cv-key-projects-grid">
                {cvData.keyProjects.map((kp) => (
                  <div key={kp.title} className="cv-mini-project-card">
                    <h5>{kp.title}</h5>
                    <p className="cv-mini-stack">{kp.stack}</p>
                    <p className="cv-mini-desc">{kp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block cv-divider">
              <h4 className="cv-section-label">ACHIEVEMENTS</h4>
              <div className="cv-ach-list">
                {cvData.achievements.map((ach) => (
                  <div key={ach.title} className="cv-ach-row">
                    <span className="cv-ach-icon" aria-hidden="true">
                      {ach.icon}
                    </span>
                    <div>
                      <h5>{ach.title}</h5>
                      <p>{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block">
              <h4 className="cv-section-label">LANGUAGES</h4>
              <div className="cv-lang-row">
                {cvData.languages.map((lang) => (
                  <span key={lang} className="cv-lang-pill">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Me Section */}
        <section id="contact" className="container section contact-showcase">
          <div className="about-header-block">
            <h2 className="about-main-heading">{contactSectionData.heading}</h2>
            <span className="about-underline" />
            <p className="muted skills-subtitle">{contactSectionData.subtitle}</p>
          </div>

          <div className="contact-avail-pill">
            <span className="avail-dot" />
            <span>{contactSectionData.statusPill}</span>
          </div>

          <div className="contact-two-col">
            <div className="contact-left-col">
              <h3 className="contact-col-heading">
                {contactSectionData.leftHeading}
              </h3>

              <div className="contact-channels-grid">
                {contactSectionData.channels.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                    rel={ch.href.startsWith("http") ? "noreferrer" : undefined}
                    className="contact-channel-card"
                  >
                    <span
                      className="channel-icon-sq"
                      style={{ background: ch.iconBg }}
                      aria-hidden="true"
                    >
                      {ch.icon}
                    </span>
                    <div className="channel-meta">
                      <span className="channel-label">{ch.label}</span>
                      <span className="channel-value">{ch.value}</span>
                    </div>
                  </a>
                ))}
              </div>

              <div className="contact-meta-panel">
                <div className="meta-panel-row">
                  <span className="meta-panel-icon pin-icon" aria-hidden="true">
                    📍
                  </span>
                  <div>
                    <div className="meta-panel-label">
                      {contactSectionData.locationLabel}
                    </div>
                    <div className="meta-panel-value">
                      {contactSectionData.locationValue}
                    </div>
                  </div>
                </div>

                <div className="meta-panel-row">
                  <span className="meta-panel-icon clock-icon" aria-hidden="true">
                    🕒
                  </span>
                  <div>
                    <div className="meta-panel-label">
                      {contactSectionData.timezoneLabel}
                    </div>
                    <div className="meta-panel-value">
                      {contactSectionData.timezoneValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-panel">
              <h3 className="contact-form-title">
                {contactSectionData.formHeading}
              </h3>
              <p className="contact-form-sub">
                {contactSectionData.formSubtitle}
              </p>

              <form onSubmit={handleFormSubmit} className="contact-form-box">
                <div className="contact-field">
                  <label htmlFor="contact-name">YOUR NAME</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">MESSAGE</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit-btn">
                  <span aria-hidden="true">✈️</span>
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p className="contact-sent-msg">
                    Message prepared! Thank you for reaching out.
                  </p>
                )}
              </form>
            </div>
          </div>

          <div className="build-great-banner">
            <h3>{contactSectionData.buildBanner.title}</h3>
            <p>{contactSectionData.buildBanner.subtitle}</p>
            <a
              href={`mailto:${profile.email}`}
              className="build-banner-btn"
            >
              <span aria-hidden="true">✉️</span>
              <span>{contactSectionData.buildBanner.ctaText}</span>
            </a>
          </div>
        </section>
      </main>

      {/* 3-Column Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a
              href="#home"
              className="brand-box"
              onClick={() => setActiveNav("home")}
            >
              <span className="brand-badge">
                {profile.name.charAt(0).toUpperCase()}
              </span>
              <span className="brand-text-wrap">
                <span className="brand-title">{profile.brandTitle}</span>
                <span className="brand-sub">{profile.brandSub}</span>
              </span>
            </a>
            <p className="muted footer-desc">{profile.footerSummary}</p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">QUICK LINKS</h4>
            <div className="quick-links-grid">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#cv">CV</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">CONNECT</h4>
            <div className="footer-social-circles">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="circle-icon pill-github"
                aria-label="GitHub"
              >
                <SocialIcon type="github" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="circle-icon pill-linkedin"
                aria-label="LinkedIn"
              >
                <SocialIcon type="linkedin" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="circle-icon pill-email"
                aria-label="Email"
              >
                <SocialIcon type="email" />
              </a>
              <a
                href={profile.telegram}
                target="_blank"
                rel="noreferrer"
                className="circle-icon pill-telegram"
                aria-label="Telegram"
              >
                <SocialIcon type="telegram" />
              </a>
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
                className="circle-icon pill-instagram"
                aria-label="Instagram"
              >
                <SocialIcon type="instagram" />
              </a>
            </div>
            <a href={`mailto:${profile.email}`} className="footer-email-line">
              <SocialIcon type="email" />
              <span>{profile.email}</span>
            </a>
          </div>
        </div>

        <div className="container footer-bottom-bar">
          <p className="muted">
            © {new Date().getFullYear()} {profile.name} — All rights reserved.
          </p>
          <p className="muted">Built with ❤️ using React + Vite</p>
        </div>
      </footer>
    </div>
  );
}