import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechBadge } from "@/components/ui/tech-badge";
import { TimelineEntry } from "@/components/ui/timeline-entry";

const getEducationLogo = (institution: string) => {
  const logoMap: { [key: string]: string } = {
    "Manipal University": "/manipal.webp",
    "Mumbai University": "/mumbai.jpeg",
  };

  return logoMap[institution] || "/default-university.png";
};

export function Education() {
  return (
    <section id="education" className="editorial-screen-rule">
      <SectionHeading index="07">Education</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {education.map((edu, index) => (
          <TimelineEntry
            key={edu.id}
            logoSrc={getEducationLogo(edu.institution)}
            logoAlt={`${edu.institution} logo`}
            delay={index * 0.06}
            elbowHeightClass="h-3"
            bodyClassName="pb-4"
            footer={
              edu.tags && edu.tags.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5">
                  {edu.tags.map((tag) => (
                    <li key={tag} className="inline-flex">
                      <TechBadge label={tag} size="sm" />
                    </li>
                  ))}
                </ul>
              ) : undefined
            }
          >
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="font-mono text-sm font-medium uppercase tracking-[0.06em] text-[var(--grid-text-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--grid-text-secondary)]">
                  {edu.degree}, {edu.field}
                </p>
              </div>

              <span className="shrink-0 font-mono text-xs uppercase tabular-nums tracking-wider text-[var(--grid-text-secondary)]">
                {edu.period}
              </span>
            </div>

            {edu.description && (
              <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--grid-text-secondary)]">
                {edu.description}
              </p>
            )}
          </TimelineEntry>
        ))}
      </div>
    </section>
  );
}
