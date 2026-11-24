// content/projects.ts — portfolio case studies (problem → solution → result).
//
// EDIT HERE: this is the single hardcoded array of projects. Add/remove entries
// freely — the Projects page maps over `projects`, and the landing page shows
// `featuredProjects` (the ones flagged `featured: true`). Each `slug` becomes the
// case-study URL (/projects/<slug>) so keep it unique and hyphenated.

export type Project = {
  slug: string;
  title: string;
  client: string;
  service: string;
  year: number;
  problem: string;
  solution: string;
  result: string;
  url?: string;
  /** Optional cover under /public/projects/… — a styled placeholder shows until it exists. */
  cover?: string;
  tags: string[];
  /** Show this one on the landing page's "Selected work" strip. */
  featured?: boolean;
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "achc",
    title: "A clear, fast web presence for ACHC",
    client: "ACHC",
    service: "Business Website",
    year: 2024,
    problem: "ACHC needed a credible, easy-to-update online presence that reflected the seriousness of their work.",
    solution: "We designed and built a fast, accessible website with a structure their team can maintain.",
    result: "A professional site that loads quickly and represents the organisation with confidence.",
    url: "https://achc.et",
    cover: "/projects/achc.png",
    tags: ["Website", "Design", "Accessibility"],
    featured: true,
  },
  {
    slug: "ethionet-agency",
    title: "A sharp landing experience for EthioNet Agency",
    client: "EthioNet Agency",
    service: "Landing Page",
    year: 2025,
    problem: "EthioNet Agency wanted a striking, conversion-focused presence online.",
    solution: "We delivered a fast landing site with clear messaging and a strong first impression.",
    result: "A polished site that communicates the agency's offering at a glance.",
    url: "https://ethionetagency.com",
    cover: "/projects/ethionet-agency.png",
    tags: ["Landing Page", "Conversion", "Brand"],
    featured: true,
  },
  {
    slug: "homicho-clinic",
    title: "Modern digital health & medical web presence for Homicho Clinic",
    client: "Homicho Clinic",
    service: "Business Website",
    year: 2024,
    problem: "Patients and staff needed an accessible, fast-loading platform to locate healthcare specialties and services.",
    solution: "We built a clean, responsive medical website and services directory tailored for fast loading on all devices.",
    result: "Improved patient engagement, direct access to clinic schedules, and reduced front-desk friction.",
    url: "https://homichoclinic.vercel.app",
    cover: "/projects/homicho-clinic.png",
    tags: ["Healthcare", "Portal", "Responsive"],
    featured: true,
  },
  {
    slug: "gebetalink",
    title: "GebetaLink — Digital food & hospitality ordering platform",
    client: "GebetaLink",
    service: "Full Digitalization",
    year: 2025,
    problem: "Food vendors and hospitality businesses struggled with fragmented manual order collection and paper menus.",
    solution: "We built GebetaLink, a centralized digital ordering menu and order processing web platform.",
    result: "Fast digital menu access, instant order dispatches, and increased repeat customer orders.",
    url: "https://gebetalink.senaycreatives.com",
    cover: "/projects/gebetalink.png",
    tags: ["Digitalization", "Ordering", "Web App"],
    featured: true,
  },
  {
    slug: "telemoon",
    title: "TeleMoon — Automated cloud deployment & service platform",
    client: "TeleMoon",
    service: "App Development",
    year: 2025,
    problem: "Developers and local operations lacked an easy, unified interface for automated deployments and bot services.",
    solution: "We engineered a robust platform interface to configure, monitor, and deploy cloud services effortlessly.",
    result: "Zero-friction management for services with real-time status and high availability.",
    url: "https://telemoon.ethiodeploy.com",
    cover: "/projects/telemoon.png",
    tags: ["App Development", "Cloud", "Automation"],
    featured: true,
  },
  {
    slug: "dialogue-ethiopia",
    title: "A content platform for Dialogue Ethiopia",
    client: "Dialogue Ethiopia",
    service: "Business Website",
    year: 2024,
    problem: "Dialogue Ethiopia needed to publish and organise their work for a wide audience.",
    solution: "We built a clean, content-first website that makes their material easy to find and read.",
    result: "A clear home for their ideas that's straightforward for the team to keep current.",
    url: "https://dialogueethiopia.org",
    tags: ["Website", "Content", "Bilingual"],
  },
  {
    slug: "database-management-system",
    title: "A custom database management system",
    client: "Private client",
    service: "App Development",
    year: 2025,
    problem: "A growing operation was drowning in spreadsheets with no single source of truth.",
    solution: "We built a tailored database management system to capture, organise, and report on their data.",
    result: "One reliable system replacing scattered files, with the reports the team actually needs.",
    tags: ["Database", "Internal tool", "Custom software"],
  },
  {
    slug: "ai-automation",
    title: "Custom automation with AI integration",
    client: "Private client",
    service: "App Development",
    year: 2025,
    problem: "Repetitive manual work was eating hours and introducing errors.",
    solution: "We designed custom automation with AI integration to handle the repetitive steps end to end.",
    result: "Hours of manual work removed each week, with fewer mistakes along the way.",
    tags: ["Automation", "AI integration", "Custom software"],
  },
];

/** Projects shown on the landing page. Falls back to the first 3 if none flagged. */
export const featuredProjects: Project[] = projects.filter((p) => p.featured).length
  ? projects.filter((p) => p.featured)
  : projects.slice(0, 3);
