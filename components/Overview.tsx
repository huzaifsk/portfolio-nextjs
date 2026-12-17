import { personalData } from "@/data/personal";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Overview() {
  return (
    <section id="about" className="editorial-screen-rule">
      <SectionHeading>About</SectionHeading>

      <Reveal className="px-5 py-6 sm:px-8 sm:py-8">
        <div className="max-w-[65ch] space-y-5">
          {personalData.bio.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.06}>
              <p className="text-normal leading-relaxed text-[var(--grid-text-secondary)]">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
