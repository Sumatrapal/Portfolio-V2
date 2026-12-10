import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { achievements } from "../../data/achievements";
import { experience } from "../../data/experience";
import { createMilestones } from "../../data/navigation";
import { projects } from "../../data/projects";
import SectionHeading from "../shared/SectionHeading";

const milestones = createMilestones({ experience, projects, achievements });

function JourneySection() {
  const reducedMotion = useReducedMotion();
  const [activeMilestone, setActiveMilestone] = useState(milestones[0].id);
  const selectedMilestone = milestones.find(({ id }) => id === activeMilestone);

  return (
    <section id="journey" className="journey section-pad">
      <SectionHeading index="05 / CAREER MILESTONES">
        A path shaped<br />by making.
      </SectionHeading>
      <p className="journey-intro">
        Select a milestone to see the education, work, projects, and achievements documented here.
      </p>
      <div className="journey-layout">
        <div className="milestone-list" role="group" aria-label="Career milestones">
          {milestones.map((milestone, index) => (
            <motion.button
              key={milestone.id}
              type="button"
              className={milestone.id === activeMilestone ? "selected" : ""}
              aria-pressed={milestone.id === activeMilestone}
              onClick={() => setActiveMilestone(milestone.id)}
              initial={reducedMotion ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : index * 0.035 }}
            >
              <span>{milestone.label}</span>
              <strong>{milestone.title}</strong>
              <small>{milestone.category}</small>
            </motion.button>
          ))}
        </div>
        {selectedMilestone && (
          <motion.article
            key={selectedMilestone.id}
            className="milestone-detail"
            role="status"
            aria-live="polite"
            initial={reducedMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.24 }}
          >
            <p className="milestone-category">{selectedMilestone.category}</p>
            <h3>{selectedMilestone.title}</h3>
            <p>{selectedMilestone.detail}</p>
            <a href={selectedMilestone.href}>View this section <ArrowUpRight size={15} /></a>
          </motion.article>
        )}
      </div>
    </section>
  );
}

export default JourneySection;
