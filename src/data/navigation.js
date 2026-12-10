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
