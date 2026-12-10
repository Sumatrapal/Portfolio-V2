import { motion, useReducedMotion } from "framer-motion";
import { exploring } from "../../data/skills";

function ExploringSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="currently-exploring" className="exploring section-pad">
      <motion.div
        className="section-heading"
        {...(reducedMotion
          ? {}
          : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } })}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <p className="section-index">A CURRENT FOCUS</p>
        <h2>Currently<br /><em>exploring.</em></h2>
      </motion.div>
      <div className="exploring-grid">
        {exploring.map(({ title, description, Icon }, index) => (
          <motion.article
            className="exploring-card"
            key={title}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <span className="exploring-icon">
              <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExploringSection;
