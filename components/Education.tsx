import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";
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
      <SectionHeading>Education</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {education.map((edu, index) => (
          <TimelineEntry
            key={edu.id}
            logoSrc={getEducationLogo(edu.institution)}
            logoAlt={`${edu.institution} logo`}
            delay={index * 0.06}
            elbowHeightClass="h-[11px]"
            bodyClassName="pb-5"
            footer={
              edu.description ? (
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--grid-text-secondary)]">
                  {edu.description}
                </p>
              ) : undefined
            }
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold tracking-tight text-[var(--grid-text-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--grid-text-secondary)]">
                  {edu.degree}, {edu.field}
                </p>
              </div>

              <span className="shrink-0 text-xs tabular-nums text-[var(--grid-text-secondary)] sm:text-sm">
                {edu.period}
              </span>
            </div>
          </TimelineEntry>
        ))}
      </div>
    </section>
  );
}
