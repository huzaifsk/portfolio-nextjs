export interface RoleProgression {
  title: string;
  period: string;
  startDate: string;
  endDate: string | null;
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate: string | null;
  summary: string;
  impact: string;
  responsibilities: string[];
  /** Optional grouped progression when holding multiple titles at one employer. */
  roles?: RoleProgression[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    company: "The Branding Club",
    role: "Frontend Engineer",
    period: "Feb 2026 - Present",
    startDate: "2026-02",
    endDate: null,
    summary:
      "Own architecture and implementation of BrandHub's order and production-order management module across the order-to-cash pipeline.",
    impact:
      "Replaced ad hoc implementations with reusable component and localization patterns, keeping four portals consistent as the product scaled.",
    responsibilities: [
      "Own architecture and implementation of BrandHub's order and production-order management module using React.js, TypeScript, Redux Toolkit, and Context API, driving order-line logic, delivery-preference and route-type rules, printproof status handling, and cancellation flows",
      "Led the rebuild of the order header and seller/product info panels into a single reusable component pattern, adopted across consolidated-order modals and custom supplier-line scenarios",
      "Designed the supplier portal's quantity-check and variance system from the ground up: a reusable modal abstraction generalizing four stage-transition flows, with live variance calculation, bulk-action tooling, and validated document upload, shipped behind a feature flag to de-risk a business-critical workflow",
      "Set technical direction for the finance and invoicing UI, covering credit notes, Exact Online integration, and PDF/HTML document templates, plus the customer portal's settings and payments surfaces",
      "Established reusable design-system patterns and an EN/NL/DE localization architecture, reducing duplication across four portals",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Context API",
      "REST APIs",
      "Localization (i18n)",
      "Feature Flags",
      "Git",
    ],
  },
  {
    id: "2",
    company: "Wolves & Company",
    role: "Software Engineer (Freelance)",
    period: "Apr 2024 - Jan 2026",
    startDate: "2024-04",
    endDate: "2026-01",
    summary:
      "Delivered performance-focused, mobile-first product work across client websites and internal tools.",
    impact:
      "Improved traffic quality, load performance, and component reuse across multiple production projects.",
    responsibilities: [
      "Architected mobile-first designs for 15+ websites, achieving 60% mobile traffic increase and 35% bounce rate reduction",
      "Improved page load time from 4.2s to 1.8s through lazy loading and optimization, consistently achieving 90+ Lighthouse scores",
      "Created 25+ reusable React components for a patient management system, reducing code duplication by 50%",
      "Implemented WCAG 2.1 AA accessibility across all projects, ensuring full keyboard navigation and screen reader support",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "SCSS",
      "Material UI",
      "Framer Motion",
    ],
  },
  {
    id: "3",
    company: "EdgeCRM",
    role: "Senior React Developer · Associate Software Engineer",
    period: "Jan 2023 - Mar 2024",
    startDate: "2023-01",
    endDate: "2024-03",
    summary:
      "Led frontend delivery for a multilingual commerce experience and built core lifecycle and account-management workflows across a growing product surface.",
    impact:
      "Improved completion rates, stability, and operational responsiveness while reducing manual user-management overhead.",
    responsibilities: [],
    roles: [
      {
        title: "Senior React Developer",
        period: "Dec 2023 - Mar 2024",
        startDate: "2023-12",
        endDate: "2024-03",
        highlights: [
          "Led development of a multilingual e-commerce portal using React and TypeScript, serving 5,000+ daily users with 99.9% uptime",
          "Designed and implemented an accessible enrollment flow for elderly users, improving completion rate from 45% to 78%",
          "Developed a real-time storefront dashboard capable of processing 1,000+ daily transactions with sub-second latency",
          "Reduced bug reports by 25% through coordinated QA and implementation of automated testing workflows",
        ],
      },
      {
        title: "Associate Software Engineer",
        period: "Jan 2023 - Dec 2023",
        startDate: "2023-01",
        endDate: "2023-12",
        highlights: [
          "Built a user lifecycle management system that reduced manual management time by 40% and minimized process errors by 25%",
          "Optimized database queries, which reduced overall data retrieval time by 60% (from 5s to 2s)",
          "Integrated secure password functionality with bcrypt, ensuring high security and 99.99% accuracy for 1,000+ users",
        ],
      },
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "bcrypt",
      "REST APIs",
      "Git",
      "Agile/Scrum",
    ],
  },
  {
    id: "4",
    company: "IlmTech Solutions",
    role: "Fullstack Engineer",
    period: "Jan 2022 - Nov 2022",
    startDate: "2022-01",
    endDate: "2022-11",
    summary:
      "Shipped core authentication, performance, and error-handling improvements across full-stack applications.",
    impact:
      "Raised product reliability while improving load speed and reducing support demand.",
    responsibilities: [
      "Developed a JWT authentication flow that reduced login errors by 30% and improved speed by 2 seconds",
      "Achieved 95+ Lighthouse scores across 5+ device breakpoints with a 40% faster mobile load time compared to the previous version",
      "Implemented robust error handling mechanisms, which led to a 35% reduction in support tickets",
    ],
    technologies: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Figma",
    ],
  },
];
