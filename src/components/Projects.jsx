const projects = [
  {
    title: "AI-Powered Job Matching Platform",
    stack: "React, Express.js, MySQL, AI API",
    description: "Matches candidates and job openings using structured profile and role data.",
  },
  {
    title: "Enterprise Resource Planning (ERP) System",
    stack: "React, Vite, Node.js",
    description: "Modular web application for managing core organizational operations.",
  },
  {
    title: "Student Attendance Mobile System",
    stack: "Android, QR Code",
    description: "Mobile attendance workflow with user authentication and QR code scanning.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-stack">{project.stack}</p>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}