import { personalData } from "@/data/personal";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Overview() {
  return (
    <section id="about" className="editorial-screen-rule">
      <SectionHeading index="01">About me</SectionHeading>

      <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] md:grid-cols-[220px_1fr]">
        <div className="border-b border-[var(--grid-border-color)] px-5 py-4 sm:border-b-0 sm:border-r sm:px-8 sm:py-8">
          <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
            Profile
          </p>
        </div>

        <Reveal className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="max-w-[65ch] space-y-5">
            {personalData.bio.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.06}>
                <p className="text-normal text-[var(--grid-text-secondary)]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
