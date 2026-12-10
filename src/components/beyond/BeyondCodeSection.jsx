import { motion, useReducedMotion } from "framer-motion";
import { interests } from "../../data/interests";
import SectionHeading from "../shared/SectionHeading";

function BeyondCodeSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="beyond-code" className="beyond-code section-pad">
      <SectionHeading index="BEYOND THE CODE">
        Room for other<br />kinds of making.
      </SectionHeading>
      <div className="interest-grid">
        {interests.map(({ title, note, Icon }, index) => (
          <motion.article
            className={`interest-card interest-card-${index + 1}`}
            key={title}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: index * 0.05 }}
          >
            <span className="interest-number">{String(index + 1).padStart(2, "0")}</span>
            <Icon size={28} strokeWidth={1.35} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{note}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default BeyondCodeSection;
