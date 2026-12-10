import { ArrowDown, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

function HeroSection() {
  const reducedMotion = useReducedMotion();
  const entrance = reducedMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section className="hero section-pad" aria-labelledby="hero-title">
      <motion.div className="hero-copy" {...entrance} transition={{ duration: 0.7 }}>
        <p className="eyebrow">COMPUTER SCIENCE · CHANDIGARH UNIVERSITY</p>
        <h1 id="hero-title">
          Building ideas into <em>intelligent software.</em>
        </h1>
        <p className="hero-intro">
          I build thoughtful digital products and practical software solutions,
          combining full-stack engineering, problem-solving, and emerging AI
          technologies.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDown size={16} />
          </a>
          <a className="button button-secondary" href="/resume.pdf" download>
            Download resume <Download size={16} />
          </a>
        </div>
        <div className="role-list" aria-label="Professional positioning">
          <span>SOFTWARE ENGINEER</span><i /><span>FULL STACK</span><i />
          <span>APPLIED AI</span>
        </div>
      </motion.div>
      <motion.div
        className="portrait-placeholder"
        role="img"
        aria-label="Professional portrait of Sumatra Pal"
        {...entrance}
        transition={{ duration: 0.8, delay: 0.12 }}
      >
        <div className="portrait-index">PROFILE / 2026</div>
        <img
          className="portrait-photo"
          src="/Professional photo.jpeg"
          alt="Sumatra Pal"
        />
        <span className="portrait-caption">Software · Full Stack · Applied AI</span>
      </motion.div>
      <a className="hero-scroll" href="#about">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </a>
    </section>
  );
}

export default HeroSection;
