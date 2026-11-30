const skillGroups = [
  {
    category: "Web & Backend",
    items: ["React", "Vite", "JavaScript", "Node.js", "Express.js", "Flask", "MySQL"],
  },
  {
    category: "Mobile & Desktop",
    items: ["Android (Java / Kotlin)", "Java Swing / RMI"],
  },
  {
    category: "Security & Tools",
    items: ["Web & System Security", "Git & GitHub", "Linux / Windows Dev Environments"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.category} className="skill-card">
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}