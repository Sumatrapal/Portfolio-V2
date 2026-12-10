import { ArrowDown, Download } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

function HeroSection() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.7 });
  const portraitX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const portraitY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const cubeRotateX = useTransform(smoothY, [-1, 1], [16, -16]);
  const cubeRotateY = useTransform(smoothX, [-1, 1], [-20, 20]);
  const titleVariants = reducedMotion
    ? undefined
    : {
      hidden: {},
      visible: { transition: { staggerChildren: 0.045, delayChildren: 0.06 } },
    };
  const wordVariants = reducedMotion
    ? undefined
    : {
      hidden: { opacity: 0, y: "0.35em", rotateX: 10 },
      visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      },
    };

  function handlePointerMove(event) {
    if (
      reducedMotion ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetPointer() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      className="hero section-pad"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.45 }}
        >
          COMPUTER SCIENCE · CHANDIGARH UNIVERSITY
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={reducedMotion ? false : "hidden"}
          animate={reducedMotion ? undefined : "visible"}
          variants={titleVariants}
        >
          <motion.span className="hero-word" variants={wordVariants}>Building</motion.span>{" "}
          <motion.span className="hero-word" variants={wordVariants}>ideas</motion.span>{" "}
          <motion.span className="hero-word" variants={wordVariants}>into</motion.span>{" "}
          <em>
            <motion.span className="hero-word" variants={wordVariants}>intelligent</motion.span>{" "}
            <motion.span className="hero-word" variants={wordVariants}>software.</motion.span>
          </em>
        </motion.h1>
        <motion.p
          className="hero-intro"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.18 }}
        >
          I build thoughtful digital products and practical software solutions,
          combining full-stack engineering, problem-solving, and emerging AI
          technologies.
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.28 }}
        >
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowDown size={16} />
          </a>
          <a className="button button-secondary" href="/resume.pdf" download>
            Download resume <Download size={16} />
          </a>
        </motion.div>
        <motion.div
          className="role-list"
          aria-label="Professional positioning"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.38 }}
        >
          <span>SOFTWARE ENGINEER</span><i /><span>FULL STACK</span><i />
          <span>APPLIED AI</span>
        </motion.div>
      </div>
      <motion.div
        className="portrait-placeholder"
        style={{ x: portraitX, y: portraitY }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.12 }}
      >
        <div className="portrait-index">PROFILE / 2026</div>
        <span className="portrait-geometry-float" aria-hidden="true">
          <motion.svg
            className="portrait-geometry"
            viewBox="0 0 64 64"
            style={{ rotateX: cubeRotateX, rotateY: cubeRotateY }}
          >
            <path d="m32 5 23 13v28L32 59 9 46V18L32 5Z" />
            <path d="m9 18 23 14 23-14M32 32v27M32 5v27" />
          </motion.svg>
        </span>
        <img
          className="portrait-photo"
          src="/Professional photo.jpeg"
          alt="Sumatra Pal"
        />
        <svg className="portrait-orbits" viewBox="0 0 600 700" aria-hidden="true">
          <ellipse cx="300" cy="350" rx="278" ry="325" transform="rotate(-12 300 350)" />
          <path d="M94 118C40 226 38 458 98 582" />
          <path d="M506 96C557 210 559 472 503 604" />
          <circle cx="92" cy="119" r="4" />
          <circle cx="505" cy="604" r="4" />
        </svg>
        <span className="portrait-spark portrait-spark-one" aria-hidden="true" />
        <span className="portrait-spark portrait-spark-two" aria-hidden="true" />
        <span className="portrait-caption">Software · Full Stack · Applied AI</span>
      </motion.div>
      <motion.a
        className="hero-scroll"
        href="#about"
        animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
        transition={reducedMotion ? undefined : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </motion.a>
    </section>
  );
}

export default HeroSection;
