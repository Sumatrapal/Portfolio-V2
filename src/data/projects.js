export const projects = [
  {
    slug: "careflow",
    title: "CareFlow",
    category: "Full Stack / Healthcare Management",
    areas: ["Web Development"],
    description:
      "A role-based healthcare management platform for patient registration, doctor discovery, appointment scheduling, and administration.",
    focus: "Role-based workflows · Appointment management",
    status: "Completed",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Sumatrapal/CareFlow",
    live: "https://careflow-one-gamma.vercel.app/",
    monogram: "CF",
    previewLabel: "CareFlow platform",
    caseStudy: {
      status: "Completed",
      overview:
        "CareFlow is a full-stack healthcare management platform for patients, doctors, and administrators, built around role-specific registration, profiles, and appointment workflows.",
      objective:
        "Provide a structured way for patients to discover doctors and manage appointments, while giving doctors and administrators distinct operational views.",
      approach:
        "The React and Vite frontend uses role-aware interfaces and API calls. An Express and MongoDB backend manages users and appointments, with JWT authentication, bcrypt password handling, role-based authorization, and scheduling checks.",
      features: [
        "Patient registration, login, profile access, doctor discovery, and appointment management",
        "Doctor login with appointment confirmation, rejection, completion, and cancellation",
        "Administrator account management, system statistics, users, and appointment monitoring",
        "JWT authentication and role-based authorization",
        "MongoDB-backed records with scheduling overlap checks",
      ],
      challenges: [
        {
          label: "Role-specific system workflows",
          problem: "Patient, doctor, and administrator users require different permissions and actions while sharing the same underlying platform.",
          approach: "I separated the interface and API responsibilities by role, using protected endpoints and role-based authorization for account and appointment operations.",
          lesson: "This work clarified how authentication, authorization, and interface structure need to align across a multi-role application.",
        },
        {
          label: "Appointment state and scheduling",
          problem: "Appointment booking needs to preserve valid states and avoid overlapping schedules for the same doctor.",
          approach: "I documented and implemented status transitions and scheduling overlap checks inside MongoDB transactions.",
          lesson: "The project reinforced the importance of server-side validation and considering data consistency alongside the booking interface.",
        },
      ],
    },
  },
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
        "The published React and Vite application separates guidance, text exploration, and the shloka library while using OpenRouter for AI-assisted conversations.",
      features: [
        "AI-powered personal guidance and conversation",
        "Vedic text exploration and a curated library of 205+ shlokas",
        "Daily wisdom and a multi-conversation interface",
      ],
      challenges: [
        {
          label: "Chat request handling",
          problem: "An earlier implementation used duplicate or nested handleSend logic, making chat submission and asynchronous request handling difficult to follow.",
          approach: "During historical debugging, I consolidated submission logic into one asynchronous handler and a single request flow.",
          lesson: "The exercise reinforced asynchronous debugging, simpler event-handler structure, and maintainable request code.",
          historical: "This experience came from an earlier implementation and is separate from the published React + Vite architecture.",
        },
        {
          label: "API routing and response handling",
          problem: "A missing /api/chat route in an earlier Next.js implementation produced 404 responses and JSON parsing errors.",
          approach: "The historical fix involved identifying the missing route, implementing app/api/chat/route.ts, and checking response validation.",
          lesson: "It clarified frontend/API communication, routing errors, and the need to account for response formats.",
          historical: "This Next.js debugging experience is not presented as part of VedaSphere's current React + Vite setup.",
        },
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
        "The vanilla HTML, CSS, and JavaScript interface presents TMDB movie data through mood-first discovery, optional filters, and contextual detail views.",
      features: [
        "Mood selection with optional movie-type and genre filters",
        "Curated initial suggestions with an option to explore more",
        "Recommendation explanations and movie-detail modals",
      ],
      challenges: [
        {
          label: "Mood-based discovery",
          problem: "Traditional discovery often starts with genres, while a viewer may know the mood they want without knowing a genre.",
          approach: "I designed a mood-led entry point with optional movie-type and genre filters, keeping selection lightweight.",
          lesson: "This clarified how to translate a user's intent into an intuitive discovery workflow.",
        },
        {
          label: "Meaningful recommendation presentation",
          problem: "A list of titles does not explain why a recommendation may fit a viewer's preferences.",
          approach: "I included recommendation explanations and movie-detail modals to add context around each dynamic result.",
          lesson: "The work reinforced the balance between useful detail and an uncluttered browsing experience.",
        },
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
      challenges: [
        {
          label: "Structuring an unstructured thought process",
          problem: "During uncertainty, people may find it difficult to distinguish facts, assumptions, fears, and possible outcomes.",
          approach: "I designed separate reflection tools and a guided flow that organises thoughts without deciding for the user.",
          lesson: "This work reinforced structured user journeys and careful, user-controlled decision-support design.",
        },
        {
          label: "Client-side persistence",
          problem: "The prototype needed to preserve reflections without adding a backend dependency.",
          approach: "I used browser localStorage and added export and deletion controls for saved reflections.",
          lesson: "It provided practical experience with browser-side data, persistence, and user control over personal information.",
        },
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
