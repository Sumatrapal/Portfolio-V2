import { ArrowUpRight, Download, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

function ContactSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contact" className="contact section-pad">
      <motion.p
        className="section-index"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
      >
        09 / CONTACT
      </motion.p>
      <motion.p
        className="contact-overline"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.05 }}
      >
        HAVE A PROJECT, IDEA, OR OPPORTUNITY?
      </motion.p>
      <motion.h2
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
      >
        Let’s build<br /><em>something meaningful.</em>
      </motion.h2>
      <motion.p
        className="contact-intro"
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.14 }}
      >
        I’m open to thoughtful conversations about software, collaboration, and
        opportunities to build useful things.
      </motion.p>
      <motion.a
        className="contact-email"
        href="mailto:sumatrapal10@gmail.com"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.18 }}
      >
        sumatrapal10@gmail.com <ArrowUpRight size={22} />
      </motion.a>
      <motion.div
        className="contact-links"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.24 }}
      >
        <a href="https://github.com/Sumatrapal" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
        <a href="https://www.linkedin.com/in/sumatrapal/" target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} />
        </a>
        <a href="mailto:sumatrapal10@gmail.com"><Mail size={16} /> Email</a>
        <a href="/resume.pdf" download>Resume <Download size={15} /></a>
      </motion.div>
    </section>
  );
}

export default ContactSection;
