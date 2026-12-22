import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const ACHIEVEMENTS = [
  {
    metric: "+60%",
    label: "Mobile traffic",
    context: "Mobile-first redesigns across 15+ client websites (with 35% lower bounce rate).",
  },
  {
    metric: "4.2s -> 1.8s",
    label: "Page load time",
    context: "Lazy loading, code splitting, and asset budgets targeting 90+ Lighthouse scores.",
  },
  {
    metric: "45% -> 78%",
    label: "Enrollment completion",
    context: "Accessible enrollment flow designed for elderly users at EdgeCRM.",
  },
  {
    metric: "-40%",
    label: "Manual admin time",
    context: "Automated user-lifecycle workflows at EdgeCRM (with 25% fewer process errors).",
  },
] as const;

export function Achievements() {
  return (
    <section id="achievements" className="editorial-screen-rule">
      <SectionHeading index="04">Engineering achievements</SectionHeading>

      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] sm:grid-cols-2 lg:grid-cols-4">
        {ACHIEVEMENTS.map((item, idx) => (
          <Reveal
            key={item.label}
            delay={idx * 0.05}
            className="bg-[var(--grid-surface)] px-5 py-6 sm:px-6 sm:py-8"
          >
            <p className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[var(--grid-text-primary)]">
              {item.metric}
            </p>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-primary)]">
              {item.label}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--grid-text-secondary)]">
              {item.context}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
