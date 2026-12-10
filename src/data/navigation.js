import { Award, Briefcase, Code2, FolderOpen } from "lucide-react";

export const navItems = [
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Work", "projects"],
  ["Experience", "experience"],
  ["Achievements", "achievements"],
  ["Certificates", "certificates"],
  ["Contact", "contact"],
];

export const journeyPreviews = [
  {
    number: "01",
    label: "CAPABILITIES",
    title: "Expertise",
    description: "See the areas I focus on.",
    href: "#expertise",
    Icon: Code2,
  },
  {
    number: "02",
    label: "SELECTED BUILDS",
    title: "Work",
    description: "Browse projects and case studies.",
    href: "#projects",
    Icon: FolderOpen,
  },
  {
    number: "03",
    label: "INTERNSHIPS",
    title: "Experience",
    description: "Explore my work timeline.",
    href: "#experience",
    Icon: Briefcase,
  },
  {
    number: "04",
    label: "MILESTONES",
    title: "Achievements",
    description: "View selected event results.",
    href: "#achievements",
    Icon: Award,
  },
];

export function createMilestones({ experience, projects, achievements }) {
  return [
    {
      id: "education",
      label: "2024 — 2028",
      category: "Education",
      title: "Computer Science Engineering",
      detail:
        "Bachelor of Engineering at Chandigarh University; expected graduation in 2028.",
      href: "#education",
    },
    ...experience.map((item, index) => ({
      id: `internship-${index}`,
      label: item.period,
      category: "Internship",
      title: item.role,
      detail: `${item.company} · ${item.mode}`,
      href: "#experience",
    })),
    ...projects.map((project) => ({
      id: `project-${project.slug}`,
      label: "Project",
      category: "Selected work",
      title: project.title,
      detail: project.description,
      href: "#projects",
    })),
    ...achievements.map((achievement) => ({
      id: `achievement-${achievement.title}`,
      label: "Achievement",
      category: "Milestone",
      title: achievement.title,
      detail: achievement.detail,
      href: "#achievements",
    })),
  ];
}
