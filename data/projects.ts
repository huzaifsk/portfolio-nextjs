export interface Project {
  id: string;
  title: string;
  description: string;
  summary: string;
  tags: string[];
  link?: string;
  github?: string;
  npm?: string;
  article?: string;
  adoptionLabel?: string;
  repoNote?: string;
  year: string;
  image?: string;
  imageAlt?: string;
  role: string;
  impact: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    title: "TraceForge",
    summary:
      "Privacy-first browser monitoring SDK and error/performance dashboard.",
    description:
      "Groups browser errors, failed API requests, and Core Web Vitals into actionable issues without pulling in third-party dependencies. Ships as a 9 KB minified + brotli core with React and Next.js integrations for render errors and server-side crashes.",
    tags: [
      "TypeScript",
      "React",
      "Next.js",
      "SDK",
      "Web Vitals",
      "Observability",
    ],
    link: "https://thetraceforge.vercel.app/",
    github: "https://github.com/huzaifsk/TraceForge",
    article: "/blog/building-browser-observability-sdk",
    year: "2025",
    image: "/traceforge.webp",
    imageAlt:
      "TraceForge browser monitoring SDK and production error and Core Web Vitals dashboard",
    role: "SDK architecture, dashboard design, and framework integrations",
    impact:
      "Gives teams production visibility into errors and slow API calls within seconds, without capturing sensitive user data.",
    highlights: [
      "9 KB minified + brotli, zero-dependency core SDK with ESM, CommonJS, and CDN builds.",
      "React and Next.js integrations capture render errors, Server Component crashes, and Route Handler failures.",
      "Privacy-by-default redaction: strips input values, cookies, headers, bodies, and query-string secrets.",
      "Issue-grouping dashboard tracking occurrences, stack traces, API failures, and LCP/INP/CLS.",
    ],
  },
  {
    id: "2",
    title: "Dextor Components",
    summary:
      "Open-source React component library built on Radix UI and Tailwind CSS.",
    description:
      "Fully typed, accessible-by-default React component library spanning form, overlay, feedback, layout, and micro-interaction primitives. Includes a precompiled stylesheet, CSS-variable dark mode tokens, and full TypeScript definitions.",
    tags: [
      "React",
      "TypeScript",
      "Radix UI",
      "TailwindCSS",
      "NPM Library",
      "Open Source",
    ],
    link: "https://component-dextor-io.pages.dev/",
    github: "https://github.com/huzaifsk/component.dextor.io",
    npm: "https://www.npmjs.com/package/dextor-components",
    adoptionLabel: "npm · dextor-components",
    repoNote: "Source repository on GitHub (huzaifsk/component.dextor.io)",
    year: "2024",
    image: "/dextor-v2.webp",
    imageAlt:
      "Dextor Components open-source React and Radix UI component library documentation and interactive playground",
    role: "Creator & maintainer — architecture, design tokens, and docs",
    impact:
      "Published to npm as a 2.x release, giving frontend teams 52 accessible, themeable components without hand-rolling focus management or ARIA behavior.",
    highlights: [
      "52 components across five categories, including form, overlay, and interaction primitives.",
      "Radix UI primitives provide focus trapping, keyboard navigation, and ARIA roles out of the box.",
      "CSS-variable dark mode tokens and precompiled stylesheet require zero Tailwind setup for consumers.",
      "Full TypeScript definitions, interactive playground, and props reference.",
    ],
  },
];
