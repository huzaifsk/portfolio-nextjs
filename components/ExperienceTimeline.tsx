import { experiences } from "@/data/experience";
import { ExperienceItem } from "@/components/experience-item";
import { SectionHeading } from "@/components/ui/section-heading";

const getCompanyLogo = (company: string) => {
  const logoMap: { [key: string]: string } = {
    "The Branding Club": "/branding-club.webp",
    "Wolves & Company": "/wolves.webp",
    EdgeCRM: "/edge.webp",
    "IlmTech Solutions": "/ilmtec.webp",
  };

  return logoMap[company] || "/default-company.png";
};

export function ExperienceTimeline() {
  return (
    <section id="experience" className="editorial-screen-rule">
      <SectionHeading index="03">Work experience</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            logoSrc={getCompanyLogo(experience.company)}
            index={index}
            defaultOpen={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
