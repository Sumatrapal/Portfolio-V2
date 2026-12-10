import { motion, useReducedMotion } from "framer-motion";
import { experience } from "../../data/experience";
import CertificateLink from "../shared/CertificateLink";

function ExperienceSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="experience" className="experience section-pad">
      <motion.div
        className="section-heading"
        {...(reducedMotion
          ? {}
          : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } })}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <p className="section-index">04 / EXPERIENCE</p>
        <h2>Learning through<br />real work.</h2>
      </motion.div>
      <div className="timeline">
        {experience.map((item, index) => (
          <motion.article
            className="timeline-item"
            key={item.company}
            initial={reducedMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="timeline-meta">
              <p>{item.period}</p>
              <span>{item.mode}</span>
              <span className="timeline-marker">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="timeline-content">
              <p className="company">{item.company}</p>
              <h3>{item.role}</h3>
              <details className="experience-details">
                <summary>View role details</summary>
                <p>{item.description}</p>
                <div className="tech-list">{item.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                {(item.certificate || item.certificateId) && (
                  <div className="experience-certificate">
                    {item.certificateId && <span>Certificate ID: {item.certificateId}</span>}
                    <CertificateLink href={item.certificate} />
                  </div>
                )}
              </details>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
