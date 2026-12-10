import { motion, useReducedMotion } from "framer-motion";
import { exploring } from "../../data/skills";
import SectionHeading from "../shared/SectionHeading";

function ExploringSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="currently-exploring" className="exploring section-pad">
      <SectionHeading index="A CURRENT FOCUS">
        Currently<br /><em>exploring.</em>
      </SectionHeading>
      <div className="exploring-journal">
        {exploring.map(({ title, description, Icon, status, note }, index) => (
          <motion.article
            className="exploring-entry"
            key={title}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <div className="exploring-entry-index">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="exploring-entry-copy">
              <div className="exploring-entry-heading">
                <h3>{title}</h3>
                {status && <span className="exploring-status">{status}</span>}
              </div>
              <p>{description}</p>
              {note && <small>{note}</small>}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExploringSection;
