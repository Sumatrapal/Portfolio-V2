import { motion, useReducedMotion } from "framer-motion";
import { skills } from "../../data/skills";
import SectionHeading from "../shared/SectionHeading";

function ExpertiseSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="expertise" className="expertise section-pad">
      <SectionHeading index="02 / EXPERTISE">
        What I can<br /><em>build.</em>
      </SectionHeading>
      <div className="skill-grid">
        {skills.map((group, index) => (
          <motion.article
            className="skill-card"
            key={group.title}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <div className="skill-card-top">
              <div className="skill-number">{group.number}</div>
              <group.Icon size={21} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <h3>{group.title}</h3>
            <p className="skill-description">{group.description}</p>
            {group.evidence && <p className="skill-evidence">{group.evidence}</p>}
            <details className="skill-details">
              <summary>Explore focus areas</summary>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </details>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExpertiseSection;
