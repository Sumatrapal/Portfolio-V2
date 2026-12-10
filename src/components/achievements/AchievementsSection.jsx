import { motion, useReducedMotion } from "framer-motion";
import { achievements } from "../../data/achievements";
import CertificateLink from "../shared/CertificateLink";

function AchievementsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="achievements section-pad">
      <motion.div
        className="section-heading"
        {...(reducedMotion
          ? {}
          : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } })}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <p className="section-index">06 / ACHIEVEMENTS</p>
        <h2>Milestones beyond<br />the classroom.</h2>
      </motion.div>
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
