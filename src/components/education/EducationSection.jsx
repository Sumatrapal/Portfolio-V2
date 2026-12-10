import { education } from "../../data/education";

function EducationSection() {
  return (
    <section id="education" className="education section-pad">
      <p className="section-index">08 / EDUCATION</p>
      <div className="education-row">
        <div>
          <p className="education-label">CURRENTLY STUDYING</p>
          <h2>{education.institutionLines[0]}<br />{education.institutionLines[1]}</h2>
        </div>
        <div className="education-details">
          <span className="education-year">{education.period}</span>
          <h3>{education.degree}</h3>
          <p>{education.field}</p>
          <span className="education-note">{education.note}</span>
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
