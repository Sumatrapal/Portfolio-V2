import { motion, useReducedMotion } from "framer-motion";
import { achievements } from "../../data/achievements";
import CertificateLink from "../shared/CertificateLink";
import SectionHeading from "../shared/SectionHeading";

function AchievementsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="achievements section-pad">
      <SectionHeading index="06 / ACHIEVEMENTS">
        Milestones beyond<br />the classroom.
      </SectionHeading>
      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <motion.article
            className="achievement"
            key={item.title}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <div className="achievement-rank">{item.rank}<small>{item.suffix}</small></div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
            {item.certificate && <CertificateLink href={item.certificate} />}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default AchievementsSection;
