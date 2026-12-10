import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { projectFilters, projects } from "../../data/projects";
import SectionHeading from "../shared/SectionHeading";

function ProjectsSection({ onOpenCaseStudy }) {
  const reducedMotion = useReducedMotion();
  const [projectFilter, setProjectFilter] = useState("All");
  const visibleProjects = projectFilter === "All"
    ? projects
    : projects.filter((project) => project.areas.includes(projectFilter));

  return (
    <section id="projects" className="projects section-pad">
      <SectionHeading index="03 / SELECTED WORK" className="projects-heading">
        Ideas, explored<br />through <em>software.</em>
      </SectionHeading>
      <div className="project-filter-row">
        <div className="project-filters" role="group" aria-label="Filter projects by area">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={projectFilter === filter ? "selected" : ""}
              aria-pressed={projectFilter === filter}
              onClick={() => setProjectFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="project-count" aria-live="polite">
          {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}
        </p>
      </div>
      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <motion.article
            layout={reducedMotion ? false : "position"}
            className={`project-card project-card-${index + 1}`}
            key={project.slug}
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.08 }}
            onPointerMove={(event) => {
              if (
                reducedMotion ||
                event.pointerType !== "mouse" ||
                !window.matchMedia("(hover: hover) and (pointer: fine)").matches
              ) return;

              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              event.currentTarget.style.setProperty("--tilt-x", `${x * 1.4}deg`);
              event.currentTarget.style.setProperty("--tilt-y", `${y * -1.4}deg`);
            }}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--tilt-x", "0deg");
              event.currentTarget.style.setProperty("--tilt-y", "0deg");
            }}
          >
            <div className="project-card-inner">
              <div className="project-media">
                {project.image ? (
                  <img src={project.image} alt={`${project.title} project screenshot`} loading="lazy" />
                ) : (
                  <div className="desktop-placeholder">
                    <span>{project.monogram || "ET"}</span>
                    <p>{project.previewLabel || "Screenshot not available"}</p>
                  </div>
                )}
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="project-body">
                <p className="project-category">{project.category}</p>
                <div className="project-title-row">
                  <motion.h3
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.12 }}
                  >
                    {project.title}
                  </motion.h3>
                  {project.status && <span className="project-status">{project.status}</span>}
                </div>
                <p className="project-description">{project.description}</p>
                <p className="project-focus">{project.focus}</p>
                <div className="tech-list">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>}
                  {project.caseStudy && (
                    <button type="button" onClick={() => onOpenCaseStudy(project)} aria-haspopup="dialog">
                      Behind the build <ArrowUpRight size={15} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
