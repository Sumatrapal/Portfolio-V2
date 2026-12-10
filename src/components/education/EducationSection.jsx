import { education } from "../../data/education";
import { motion, useReducedMotion } from "framer-motion";

function EducationSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="education section-pad">
      <motion.p
        className="section-index"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
      >
        08 / EDUCATION
      </motion.p>
      <motion.div
        className="education-row"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.08 }}
      >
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
      </motion.div>
    </section>
  );
}

export default EducationSection;
