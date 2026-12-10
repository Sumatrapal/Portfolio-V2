import { Brain, Code2, Layers } from "lucide-react";

export const skills = [
  {
    number: "01",
    title: "Software Engineering",
    description:
      "I use programming fundamentals to break down problems, structure implementations, and improve maintainability.",
    Icon: Code2,
    items: ["C++", "Data Structures", "Algorithms", "OOP", "Problem Solving"],
    evidence: "Practical foundations for implementation, debugging, and technical problem solving.",
  },
  {
    number: "02",
    title: "Full Stack Development",
    description:
      "I build browser interfaces and connect them to application logic, APIs, and client-side data.",
    Icon: Layers,
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "REST APIs",
      "SQL",
    ],
    evidence: "Applied across CineMuse, ClearWithin, CareFlow, and VedaSphere.",
  },
  {
    number: "03",
    title: "Applied AI / ML",
    description:
      "I integrate AI capabilities into user-facing workflows and ground experiments in practical product questions.",
    Icon: Brain,
    items: [
      "Python",
      "ML Fundamentals",
      "Data Analysis",
      "AI API Integration",
    ],
    evidence: "Demonstrated through AI-assisted guidance in VedaSphere.",
  },
];

export const exploring = [
  {
    title: "LLM-powered application development",
    description: "Investigating how prompts, response handling, and UI states come together in useful AI-supported workflows.",
    Icon: Brain,
    status: "Experimenting",
    note: "Following the patterns established by VedaSphere while evaluating maintainable implementation choices.",
  },
  {
    title: "Practical model evaluation",
    description: "Learning to judge AI behavior through focused scenarios, consistency checks, and response quality.",
    Icon: Layers,
    status: "Exploring",
    note: "Interested in repeatable checks rather than treating model output as inherently correct.",
  },
  {
    title: "Applied AI deployment",
    description: "Investigating the boundaries around API integration, user-facing error states, and responsible product behavior.",
    Icon: Code2,
    status: "Building",
    note: "Extending the learning from API and chat-flow work without assuming production maturity.",
  },
];
