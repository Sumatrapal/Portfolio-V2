export const projects = [
  {
    slug: "vedasphere",
    title: "VedaSphere",
    category: "AI / Web Application",
    areas: ["Applied AI / ML"],
    description:
      "An AI-powered Vedic guidance platform combining conversational discovery with curated wisdom and shloka exploration.",
    focus: "Knowledge discovery · Conversational guidance",
    status: "Completed",
    stack: ["React", "Vite", "OpenRouter API"],
    github: "https://github.com/Sumatrapal/VedaSphere",
    live: "https://veda-sphere.vercel.app/",
    image: "/images/projects/vedasphere.png",
    caseStudy: {
      status: "Completed",
      overview:
        "A Vedic guidance experience built around conversational exploration, curated wisdom, and shloka discovery.",
      objective:
        "Make Vedic knowledge approachable through a responsive web interface and AI-assisted personal guidance.",
      approach:
        "The public repository describes a modular React and Vite application, with dedicated views for guidance, text exploration, and a shloka library. Its AI integration uses OpenRouter.",
      features: [
        "AI-powered personal guidance and conversation",
        "Vedic text exploration and a curated library of 205+ shlokas",
        "Daily wisdom and a multi-conversation interface",
      ],
    },
  },
  {
    slug: "cinemuse",
    title: "CineMuse",
    category: "Web Application / Movie Discovery",
    areas: ["Web Development"],
    description:
      "A mood-led movie discovery app that uses TMDB data to pair viewing moods with curated film suggestions.",
    focus: "Mood-based discovery · TMDB integration",
    stack: ["HTML", "CSS", "JavaScript", "TMDB API"],
    github: "https://github.com/Sumatrapal/CineMuse",
    live: "https://cine-muse-henna.vercel.app/",
    image: "/images/projects/cinemuse.png",
    caseStudy: {
      overview:
        "A cinematic movie discovery experience focused on mood-first recommendations rather than open-ended browsing.",
      objective:
        "Help visitors find a movie by starting with how they feel, then narrowing by movie type or genre.",
      approach:
        "The published project uses a vanilla HTML, CSS, and JavaScript interface with TMDB movie data.",
      features: [
        "Mood selection with optional movie-type and genre filters",
        "Curated initial suggestions with an option to explore more",
        "Recommendation explanations and movie-detail modals",
      ],
    },
  },
  {
    slug: "clearwithin",
    title: "ClearWithin",
    category: "Web Application / Reflection Tool",
    areas: ["Web Development"],
    description:
      "A browser-based reflection prototype for organizing difficult thoughts, exploring perspectives, and considering a thoughtful next step.",
    focus: "Guided reflection · Decision support",
    status: "Prototype in progress",
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    github: "https://github.com/Sumatrapal/ClearWithin",
    live: "https://clearwithin.vercel.app/",
    image: "/images/projects/clearwithin.png",
    caseStudy: {
      status: "Prototype in progress",
      overview:
        "ClearWithin is a client-side reflection and decision-support prototype that helps people explore uncertainty without making decisions for them.",
      objective:
        "Offer a calm, structured way to reflect, separate facts from assumptions and fears, and consider options before choosing a next step.",
      approach:
        "The project uses HTML, CSS, and JavaScript. Reflection guidance is scripted rather than powered by a live AI service, and saved reflections are stored in the browser.",
      features: [
        "Guided reflection flow with an end-of-session summary",
        "Tools for untangling thoughts, separating facts from fears, comparing options, and exploring perspectives",
        "Browser-saved reflections, with controls to export or delete saved data",
      ],
    },
  },
  {
    slug: "hospital-webpage",
    title: "Hospital Webpage",
    category: "Web Development",
    areas: ["Web Development"],
    description:
      "A responsive hospital website that organizes care information and services in a clear, accessible layout.",
    focus: "Responsive layout · Service information",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Sumatrapal/Hospital-webpage",
    live: "https://hospital-webpage-six.vercel.app/",
    image: "/images/projects/hospital.png",
  },
];

export const projectFilters = ["All", "Web Development", "Applied AI / ML"];
