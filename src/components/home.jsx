export default function Home() {
  return (
    <section id="home" className="section home-section">
      <p className="greeting">Hello! I&apos;m</p>
      <h1 className="hero-title">Dawit Developer</h1>
      <p className="hero-subtitle">Full-Stack Developer &amp; Cybersecurity Enthusiast</p>
      <p className="hero-summary">
        4th-year Software Engineering student building practical web, mobile, and security solutions.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn-primary">View Projects</a>
        <a href="#contact" className="btn-secondary">Contact Me</a>
      </div>
    </section>
  );
}