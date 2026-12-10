import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { journeyPreviews } from "../../data/navigation";

function JourneyPreviewSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="journey-preview section-pad" aria-labelledby="journey-preview-title">
      <motion.div
        className="journey-preview-heading"
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        <p className="section-index">A SHORTCUT THROUGH MY WORK</p>
        <h2 id="journey-preview-title">Explore my journey.</h2>
      </motion.div>
      <div className="journey-preview-grid">
        {journeyPreviews.map(({ number, label, title, description, href, Icon }, index) => (
          <motion.a
            className="journey-preview-card"
            href={href}
            key={href}
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.38, delay: reducedMotion ? 0 : index * 0.05 }}
          >
            <span className="journey-preview-number">{number}</span>
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
            <span className="journey-preview-label">{label}</span>
            <strong>{title}</strong>
            <span className="journey-preview-description">{description}</span>
            <ArrowUpRight className="journey-preview-arrow" size={16} aria-hidden="true" />
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default JourneyPreviewSection;
