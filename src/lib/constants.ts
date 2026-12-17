import { Project } from "@/types";

export const RESUME_URL =
  "https://docs.google.com/document/d/194KKAOX1v8vjmr5ZxxO_iw_dAlI9vCMVRNK2RULc6r0/edit?tab=t.0";

export const NAV_LINKS = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/about" },
  { name: "My Work", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
  { name: "Résumé", href: RESUME_URL, external: true },
];

export const CONTACT_EMAIL = "anandanayanofficial@gmail.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/nayan-b-anand-15bb881a2/",
  github: "https://github.com/nayananandofficial/",
  x: "https://x.com/NayanAnand95879",
  instagram: "https://www.instagram.com/nayan__anand/",
};

const fluxo: Project = {
  id: "1",
  slug: "fluxoboard",
  title: "FluxoBoard | Adaptive Task Manager",
  description:
    "Drag cards between Kanban lists, set due dates and break larger tasks into subtasks. Your board stays in order across sessions.",
  longDescription:
    "Trello-style Kanban task manager supporting Boards → Lists → Cards → Subtasks with persistent backend storage.\nBuilt using React (Vite) and Supabase (PostgreSQL) with a layered architecture (UI → Context → Services → DB).\nImplements drag-and-drop task management, optimistic UI updates, and normalized relational data models for scalable workflows.",
  video: {url: "/videos/fluxoboard/Fluxoboardvid.mp4", poster: "/images/fluxoboard/fluxoPoster.png"},
  image: "/images/fluxoboard/fluxo.png",
  images: [
    "/images/fluxoboard/fluxo1.png",
    "/images/fluxoboard/fluxo2.png",
  ],
  technologies: ["React", "Vite", "Supabase", "PostgreSQL", "Tailwind CSS"],
  category: "Full Stack Web Application",
  githubUrl: "https://github.com/nayananandofficial/Adaptive_Task_Manager",
  liveUrl: "https://fluxoboard.vercel.app/",
  features: [
    "Authentication with onboarding and role-based workspace",
    "Kanban board with Boards → Lists → Cards → Subtasks hierarchy",
    "Drag-and-drop task management with persistent ordering",
    "Card detail panel with labels, due dates, and subtasks",
  ],
  enggdecs: [
    "Designed layered architecture (UI → Context → Services → Database) for maintainable state flow",
    "Implemented drag-and-drop with position reindexing and database persistence",
    "Built normalized relational schema in PostgreSQL for boards, lists, cards, and subtasks",
    "Integrated Supabase Auth with fallback mode for development resilience"
  ],
};

const meteor: Project = {
  id: "2",
  slug: "meteor",
  title: "METEOR | Enterprise HPC Site",
  description:
    "A hardware catalog that takes visitors from animated product introductions to detailed processor, GPU and AI platform specifications.",
  longDescription:
    "A premium brand experience built for enterprise HPC hardware visibility.\nLeveraged Framer Motion to create a high-fidelity 'meteor' aesthetic with smooth scroll-triggered transitions.\nArchitected a comprehensive product routing system to manage complex technical specifications across processors, GPUs, and AI platforms.",
  image: "/images/meteor/meteor-img1.webp", // Use a high-quality screenshot
  video: {
    url: "https://github.com/user-attachments/assets/3a2ce7bf-5dd8-48d6-a2b9-6833eca789a7",
    poster: "/images/meteor/meteor-img1.webp"
  },
  images: [
    "/images/meteor/meteor-img2.webp",
    "/images/meteor/meteor-img3.webp",
    "/images/meteor/meteor-img4.webp"
  ],
  technologies: ["React", "Vite", "Framer Motion", "Tailwind CSS", "React Router"],
  category: "Marketing Site (Enterprise Tech)",
  githubUrl: "https://github.com/nayananandofficial/METEOR",
  liveUrl: "https://meteor-hpc.netlify.app/",
  features: [
    "Dynamic multi-level routing for detailed hardware product specs",
    "Immersive brand storytelling pages for manufacturing and AI narratives",
    "Fully responsive architecture tested for mobile performance",
  ],
  enggdecs: [
    "Utilized Framer Motion variants for orchestrated entry animations",
    "Implemented a centralized redirect strategy for seamless SPA routing on Netlify",
    "Optimized production build with Gzip/Brotli compression for fast asset delivery",
  ],
};

const speakMind: Project = {
  id: "3",
  slug: "speakmind",
  title: "SpeakMind - AI Voice Assistant",
  description:
    "Ask a question aloud and hear the reply. The interface shows when it is listening, processing or speaking.",
  longDescription:
    "Real-time voice interaction system handling speech-to-text, LLM processing, and text-to-speech output\nBuilt with a Node.js and Express backend to process async voice requests and manage response flow\nEngineered modular API services, validation, and state handling to maintain smooth conversation without latency breaks",
  video: {url: "", poster: ""},
  image: "/images/speakmind/speakmind.png",
  images: ["/images/speakmind/speakmind-1.png"],
  technologies: [
    "React",
    "Node.js",
    "Express",
    "OpenRouter API",
    "SpeechSynthesis",
  ],
  category: "AI Application",
  githubUrl: "https://github.com/nayananandofficial/speakmind.git",
  liveUrl: "",
  features: [
    "Real-time speech to AI to voice response pipeline",
    "Async request handling with controlled response flow",
    "Modular backend architecture for scalable API integration",
  ],
  enggdecs: [
    "Designed async flow to handle speech input and API latency without blocking UI",
    "Structured backend into modular services for clean API orchestration",
    "Managed frontend state transitions for listening, processing, and playback phases",
  ],
};

const archivedProjects: Project[] = [
  {
    id: "4",
    slug: "business-dashboard",
    title: "Business Dashboard MVP",
    description:
      "Admin dashboard for structured CRUD workflows and internal data management.",
    longDescription:
      "Structured CRUD admin system for managing internal operational records\nBuilt with Next.js and TypeScript for predictable record workflows and table-based management\nDesigned modular state and reusable components to support scalable admin operations",
    image: "/images/business-dashboard/business-dashboard.png",
    video: {url: "", poster: ""},
    images: [
      "/images/business-dashboard/business-dashboard-1.jpg",
      "/images/business-dashboard/business-dashboard-2.jpg",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    category: "Web Application (Admin Dashboard)",
    githubUrl: "https://github.com/nayananandofficial/business-dashboard.git",
    liveUrl: "https://business-dashboard-neon-eight.vercel.app",
    features: [
      "Dashboard table view for structured operational record management",
      "Create, edit, and delete workflows with immediate UI updates",
      "Page-based admin flow connecting dashboard, create, and edit views",
    ],
    enggdecs: [
      "Centralized form state for predictable record updates",
      "Modeled data structures to match backend-ready CRUD patterns",
      "Kept UI components modular to enable future API integration",
    ],
  },
  {
    id: "5",
    slug: "southspice",
    title: "SouthSpice - Restaurant Ordering System (Demo)",
    description:
      "Restaurant ordering system with cart state management and backend-ready architecture.",
    longDescription:
      "Restaurant ordering system simulating real-world menu to cart to checkout flow\nBuilt with React and TypeScript using structured state management for order handling\nDesigned mock API layers and reusable data models to mirror production backend behavior",
    video: {url: "", poster: ""},
    image: "/images/southspice/southspice.png",
    images: ["/images/southspice/southspice-1.png", "/images/southspice/southspice-2.png"],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Web Speech API",
    ],
    category: "Web Application UI (Demo)",
    githubUrl: "https://github.com/Visuals-Smart-Tech/SOUTHSPICE.git",
    liveUrl: "https://www.southspice.visualstech.in/",
    features: [
      "Dynamic menu browsing with category-based restaurant item discovery",
      "Cart management with quantity updates and aggregated order state",
      "End-to-end ordering flow from menu selection to checkout screen",
    ],
    enggdecs: [
      "Centralized cart state to maintain consistent order data across views",
      "Structured mock API responses to match backend-ready contracts",
      "Designed responsive layout to support stable ordering across devices",
    ],
  },
];

const glide: Project = {
  id: "6",
  slug: "glide",
  title: "Glide | Ride booking prototype",
  description:
    "Riders set a pickup pin and preview a fare. Nearby drivers can accept the trip and verify pickup with a four-digit code.",
  longDescription:
    "I built two views of the same trip. Riders can drag either map pin to adjust the route before booking. Drivers see nearby requests and can accept a ride from their own screen.\nIf a connection drops, both screens need to agree on whether the trip has started. Glide checks the saved ride status when the connection returns.\nThis is a prototype. Payments happen outside the app.",
  image: "/images/glide.svg",
  images: [],
  technologies: ["Next.js", "Supabase", "React Leaflet", "TypeScript", "OpenStreetMap"],
  category: "Full-stack prototype",
  features: [
    "Search for an address, use the current location or place a pin on the map",
    "Estimate the fare from road distance before signing in",
    "Follow the trip from driver acceptance through pickup and completion",
  ],
  enggdecs: [
    "Use a database function to decide which driver gets the trip when two drivers accept at once",
    "Fetch the pickup code separately for the rider so it stays out of shared ride data",
    "Combine live updates with periodic checks to recover missed changes",
  ],
};

const forumAgent: Project = {
  id: "7",
  slug: "forum-agent",
  title: "Forum Agent | AI research tool",
  description:
    "Paste a Stack Overflow link to turn a long question and its answers into a short technical summary.",
  longDescription:
    "I built Forum Agent for a hackathon to make long debugging threads easier to scan. The reader supplies a thread URL and gets a summary of the discussion.\nThe server fetches the page through a local Bright Data browser and extracts the discussion before sending it to a language model. The demo requires that local service.",
  image: "/images/forum-agent.svg",
  images: [],
  technologies: ["Next.js", "Cheerio", "OpenRouter", "TypeScript", "Bright Data"],
  category: "Hackathon project",
  features: [
    "Summarize a specific Stack Overflow thread by URL",
    "Reuse cached answers when revisiting a question",
    "Show progress and explain when a page cannot be read",
  ],
  enggdecs: [
    "Use Cheerio to isolate questions and answers from unrelated page content",
    "Keep browser automation and model requests in a Next.js API route",
    "Handle empty extractions before requesting a summary",
  ],
};

export const PROJECTS = [glide, meteor, fluxo, forumAgent, speakMind];
export const PROJECTS_BY_ROUTE = [...PROJECTS, ...archivedProjects];
