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
  items: SkillItem[];
}

const STACK_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Language",
    items: [
      { name: "TypeScript", icon: "/typescript.svg" },
      { name: "JavaScript", icon: "/javascript.svg" },
      { name: "HTML5", icon: "/html5.svg" },
      { name: "CSS3", icon: "/css_old.svg" },
    ],
  },
  {
    index: "02",
    title: "Frontend",
    items: [
      { name: "React.js", icon: "/react_light.svg" },
      { name: "Next.js", icon: "/nextjs_icon_dark.svg" },
      { name: "Tailwind CSS", icon: "/tailwindcss.svg" },
      { name: "Redux", icon: "/redux.svg" },
      { name: "TanStack Query", icon: "/tanstack.svg" },
      { name: "React Router", icon: "/reactrouter.svg" },
      { name: "Framer Motion", icon: "/motion_dark.svg" },
      { name: "Ant Design", icon: "/ant-design-dark-theme.svg" },
      { name: "SCSS", icon: "/sass.svg" },
    ],
  },
  {
    index: "03",
    title: "Backend & Database",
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
    title: "Workflow",
    items: [
      { name: "Claude", icon: "/claude-ai-icon.svg" },
      {
        name: "ChatGPT",
        lightIcon: "/openai.svg",
        darkIcon: "/openai_dark.svg",
      },
      { name: "Gemini", icon: "/gemini.svg" },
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
    title: "Design",
    items: [{ name: "Figma", icon: "/figma.svg" }],
  },
];

export function Skills() {
  return (
    <section id="skills" className="editorial-screen-rule">
      <SectionHeading index="02">Stack</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {STACK_CATEGORIES.map((category) => (
          <div
            key={category.index}
            className="grid grid-cols-1 sm:grid-cols-[200px_1fr] md:grid-cols-[220px_1fr]"
          >
            <div className="border-b border-dashed border-[var(--grid-border-color)] px-5 py-3 sm:border-b-0 sm:border-r sm:px-8 sm:py-3.5">
              <div className="flex items-center gap-2.5 sm:h-7">
                <span className="font-mono text-xs tabular-nums text-[var(--grid-text-secondary)]">
                  {category.index}
                </span>
                <h3 className="text-xs uppercase tracking-[0.1em] font-medium text-[var(--grid-text-primary)]">
                  {category.title}
                </h3>
              </div>
            </div>

            <div className="px-5 py-3 sm:px-6 sm:py-3.5">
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
