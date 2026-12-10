import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

function ProjectCaseStudy({ project, onClose }) {
  const dialogRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector(".case-study-close")?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="case-study-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        className="case-study-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-study-${project.slug}-title`}
        tabIndex={-1}
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        <button
          className="case-study-close"
          type="button"
          onClick={onClose}
          aria-label="Close case study"
        >
          <X size={19} />
        </button>
        <p className="case-study-eyebrow">{project.category} / CASE STUDY</p>
        <h2 id={`case-study-${project.slug}-title`}>{project.title}</h2>
        {project.caseStudy.status && (
          <p className="case-study-status">{project.caseStudy.status}</p>
        )}
        <div className="case-study-overview">
          <h3>Problem space &amp; project context</h3>
          <p>{project.caseStudy.overview}</p>
        </div>

        <div className="case-study-sections">
          <section>
            <h3>Project objective</h3>
            <p>{project.caseStudy.objective}</p>
          </section>
          <section>
            <h3>Approach &amp; documented decisions</h3>
            <p>{project.caseStudy.approach}</p>
          </section>
          <section>
            <h3>Documented features</h3>
            <ul>
              {project.caseStudy.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Technology</h3>
            <div className="tech-list">
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>
        </div>

        <section className="case-study-retrospective">
          <h3>Challenges, contribution &amp; lessons</h3>
          {project.caseStudy.challenges?.length ? (
            <div className="challenge-list">
              {project.caseStudy.challenges.map((challenge, index) => (
                <article className="challenge-item" key={challenge.label}>
                  <div className="challenge-number">{String(index + 1).padStart(2, "0")}</div>
                  <div className="challenge-copy">
                    <h4>{challenge.label}</h4>
                    <dl>
                      <div><dt>Problem</dt><dd>{challenge.problem}</dd></div>
                      <div><dt>Approach</dt><dd>{challenge.approach}</dd></div>
                      <div><dt>Lesson</dt><dd>{challenge.lesson}</dd></div>
                    </dl>
                    {challenge.historical && (
                      <p className="historical-context">{challenge.historical}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="case-study-placeholder">Retrospective challenge details are not yet available and remain intentionally incomplete.</p>
          )}
        </section>
        <p className="case-study-transparency">This summary sticks to information documented in the project repository and avoids inferring personal implementation details.</p>
        <div className="case-study-links">
          <a href={project.github} target="_blank" rel="noreferrer">
            View repository <ArrowUpRight size={16} />
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              Open live project <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectCaseStudy;
