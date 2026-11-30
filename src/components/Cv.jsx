import { cvData, profile } from "../data/portfolioData";

export default function Cv() {
  const handlePrintCv = () => {
    window.print();
  };

  return (
    <section id="cv" className="container">
      <div className="cv-header">
        <div>
          <h2>Curriculum Vitae (CV)</h2>
          <p className="muted">
            {profile.name} — {profile.email} • {profile.location}
          </p>
        </div>
        <button type="button" onClick={handlePrintCv} className="btn btn-primary">
          Print / Save as PDF
        </button>
      </div>

      <div className="card cv-block">
        <h3>Professional Summary</h3>
        <p className="muted" style={{ marginTop: "0.5rem" }}>
          {cvData.summary}
        </p>
      </div>

      <div className="cv-grid">
        <div className="card">
          <h3>Education</h3>
          <div className="cv-list">
            {cvData.education.map((item, index) => (
              <div key={index} className="cv-item">
                <span className="cv-period">{item.period}</span>
                <h4>{item.title}</h4>
                <p className="muted">{item.organization}</p>
                <p className="muted" style={{ marginTop: "0.35rem" }}>
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Experience & Projects</h3>
          <div className="cv-list">
            {cvData.experience.map((item, index) => (
              <div key={index} className="cv-item">
                <span className="cv-period">{item.period}</span>
                <h4>{item.title}</h4>
                <p className="muted">{item.organization}</p>
                <p className="muted" style={{ marginTop: "0.35rem" }}>
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}