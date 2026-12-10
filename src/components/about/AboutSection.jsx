import { motion, useReducedMotion } from "framer-motion";

function AboutSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="about section-pad">
      <motion.p
        className="section-index"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
      >
        01 / INTRODUCTION
      </motion.p>
      <div className="about-grid">
        <motion.h2
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.5 }}
        >
          I’m interested in the full story behind a product.
          <motion.span
            className="section-heading-stroke"
            aria-hidden="true"
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : 0.18 }}
          />
        </motion.h2>
        <motion.div
          className="about-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.1 }}
        >
          <p>
            I like seeing how interface, application logic, and data fit
            together—and making choices that keep the experience useful and
            dependable. Coursework, internships, and personal projects give me
            different ways to explore that craft.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
