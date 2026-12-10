import { motion, useReducedMotion } from "framer-motion";

function SectionHeading({ index, children, className = "" }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`section-heading ${className}`.trim()}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reducedMotion ? 0 : 0.55 }}
    >
      <p className="section-index">{index}</p>
      <h2>
        {children}
        <motion.span
          className="section-heading-stroke"
          aria-hidden="true"
          initial={reducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.18 }}
        />
      </h2>
    </motion.div>
  );
}

export default SectionHeading;
