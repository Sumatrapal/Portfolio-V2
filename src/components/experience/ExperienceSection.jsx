import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { experience } from "../../data/experience";
import CertificateLink from "../shared/CertificateLink";
import SectionHeading from "../shared/SectionHeading";

function ExperienceSection() {
  const reducedMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 35%"],
  });
  const timelineProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="experience section-pad">
      <SectionHeading index="04 / EXPERIENCE">
        Learning through<br />real work.
      </SectionHeading>
      <div className="timeline" ref={timelineRef}>
        <motion.span
          className="timeline-progress"
          aria-hidden="true"
          style={{ scaleY: reducedMotion ? 1 : timelineProgress }}
        />
        {experience.map((item, index) => (
          <motion.article
            className="timeline-item"
            key={item.company}
            initial={reducedMotion ? false : { opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="timeline-meta">
              <p>{item.period}</p>
              <span>{item.mode}</span>
              <span className="timeline-marker">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="timeline-content">
              <p className="company">{item.company}</p>
              <h3>{item.role}</h3>
              <details className="experience-details">
                <summary>View role details</summary>
                <p>{item.description}</p>
                <div className="tech-list">{item.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                {(item.certificate || item.certificateId) && (
                  <div className="experience-certificate">
                    {item.certificateId && <span>Certificate ID: {item.certificateId}</span>}
                    <CertificateLink href={item.certificate} />
                  </div>
                )}
              </details>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
