import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";

interface SkillItem {
  name: string;
  icon?: string;
  lightIcon?: string;
  darkIcon?: string;
  kind?: "github";
}

interface SkillCategory {
  index: string;
  title: string;
  note?: string;
  items: SkillItem[];
}

const STACK_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "UI & Frontend",
    items: [
      { name: "TypeScript", icon: "/typescript.svg" },
      { name: "JavaScript", icon: "/javascript.svg" },
      { name: "React.js", icon: "/react_light.svg" },
      { name: "Next.js", icon: "/nextjs_icon_dark.svg" },
      { name: "HTML5", icon: "/html5.svg" },
      { name: "CSS3", icon: "/css_old.svg" },
      { name: "Tailwind CSS", icon: "/tailwindcss.svg" },
      { name: "SCSS", icon: "/sass.svg" },
      { name: "Framer Motion", icon: "/motion_dark.svg" },
      { name: "Ant Design", icon: "/ant-design-dark-theme.svg" },
      { name: "Figma", icon: "/figma.svg" },
    ],
  },
  {
    index: "02",
    title: "State & Routing",
    items: [
      { name: "Redux", icon: "/redux.svg" },
      { name: "TanStack Query", icon: "/tanstack.svg" },
      { name: "React Router", icon: "/reactrouter.svg" },
    ],
  },
  {
    index: "03",
    title: "Backend & Data",
    items: [
      { name: "Node.js", icon: "/nodejs.svg" },
      {
        name: "Express.js",
        lightIcon: "/expressjs.svg",
        darkIcon: "/expressjs_dark.svg",
      },
      { name: "MongoDB", icon: "/mongodb-icon-dark.svg" },
    ],
  },
  {
    index: "04",
    title: "Delivery & Review",
    items: [
      { name: "Git", icon: "/git.svg" },
      { name: "GitHub", kind: "github" },
      { name: "GitLab", icon: "/gitlab.svg" },
      { name: "npm", icon: "/npm.svg" },
      {
        name: "Vercel",
        lightIcon: "/vercel.svg",
        darkIcon: "/vercel_dark.svg",
      },
      { name: "Cloudflare", icon: "/cloudflare.svg" },
    ],
  },
  {
    index: "05",
    title: "AI-Assisted Workflow",
    note: "Used for refactoring, test scaffolding, and PR review; every output is verified manually with TypeScript, ESLint, and build checks.",
    items: [
      { name: "Claude", icon: "/claude-ai-icon.svg" },
      {
        name: "ChatGPT",
        lightIcon: "/openai.svg",
        darkIcon: "/openai_dark.svg",
      },
      { name: "Gemini", icon: "/gemini.svg" },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="editorial-screen-rule">
      <SectionHeading index="05">Technical skills</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {STACK_CATEGORIES.map((category) => (
          <div
            key={category.index}
            className="grid grid-cols-1 sm:grid-cols-[200px_1fr] md:grid-cols-[230px_1fr]"
          >
            <div className="border-b border-dashed border-[var(--grid-border-color)] px-5 py-3.5 sm:border-b-0 sm:border-r sm:px-8 sm:py-4">
              <div className="flex items-center gap-2.5 sm:h-7">
                <span className="font-mono text-xs tabular-nums text-[var(--grid-text-secondary)]">
                  {category.index}
                </span>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--grid-text-primary)]">
                  {category.title}
                </h3>
              </div>
            </div>

            <div className="space-y-2.5 px-5 py-3.5 sm:px-6 sm:py-4">
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li key={item.name} className="inline-flex">
                    <TechBadge
                      label={item.name}
                      icon={item.icon}
                      lightIcon={item.lightIcon}
                      darkIcon={item.darkIcon}
                      kind={item.kind}
                      size="md"
                    />
                  </li>
                ))}
              </ul>
              {category.note && (
                <p className="max-w-[65ch] text-xs leading-relaxed text-[var(--grid-text-secondary)]">
                  {category.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
