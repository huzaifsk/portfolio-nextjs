import { Contact } from "@/components/Contact";
import { Achievements } from "@/components/Achievements";
import { BlogList } from "@/components/BlogList";
import { Education } from "@/components/Education";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Overview } from "@/components/Overview";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Skills } from "@/components/skills";
import { Hero } from "@/components/hero";
import { SectionDivider } from "@/components/ui/section-divider";
import { education } from "@/data/education";
import { personalData } from "@/data/personal";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";

export default function Home() {
  const allPosts = getAllPosts();
  const recentPosts = allPosts.slice(0, 3);
  const personId = `${siteConfig.url}/#person`;
  const websiteId = `${siteConfig.url}/#website`;
  const profilePageId = `${siteConfig.url}/#profilepage`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: personalData.name,
        alternateName: "huzaifsk",
        givenName: "Huzaif",
        familyName: "Shaikh",
        jobTitle: personalData.role,
        description: siteConfig.description,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        email: personalData.email,
        telephone: personalData.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        url: siteConfig.url,
        mainEntityOfPage: { "@id": profilePageId },
        worksFor: {
          "@type": "Organization",
          name: "The Branding Club",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: personalData.role,
          occupationLocation: {
            "@type": "City",
            name: "Mumbai",
          },
          skills:
            "React.js, Next.js, TypeScript, JavaScript, Redux Toolkit, TanStack Query, Tailwind CSS, Core Web Vitals, WCAG 2.1 AA, Design Systems, Technical SEO",
        },
        hasCredential: education.map((edu) => ({
          "@type": "EducationalOccupationalCredential",
          name: `${edu.degree} in ${edu.field}`,
          credentialCategory: "degree",
          recognizedBy: {
            "@type": "CollegeOrUniversity",
            name: edu.institution,
          },
        })),
        alumniOf: education.map((edu) => ({
          "@type": "CollegeOrUniversity",
          name: edu.institution,
        })),
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Redux Toolkit",
          "Context API",
          "TanStack Query",
          "Tailwind CSS",
          "Radix UI",
          "Design Systems",
          "Node.js",
          "Express.js",
          "MongoDB",
          "REST APIs",
          "Internationalization (i18n)",
          "Web Performance",
          "Core Web Vitals",
          "Web Accessibility (WCAG 2.1 AA)",
          "Technical SEO",
          "AI-Assisted Engineering",
          "Model Context Protocol (MCP)",
        ],
        sameAs: [
          personalData.social.github,
          personalData.social.linkedin,
          personalData.social.twitter,
          "https://linktr.ee/huzaif_shaikh",
          personalData.social.cal,
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        inLanguage: "en-US",
        author: { "@id": personId },
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
        inLanguage: "en-US",
        dateModified: "2026-12-22",
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: "Selected Projects by Huzaif Shaikh",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": project.github
              ? ["SoftwareSourceCode", "CreativeWork"]
              : "CreativeWork",
            name: project.title,
            description: project.description,
            abstract: project.summary,
            url: project.link ?? project.github ?? siteConfig.url,
            ...(project.github
              ? {
                  sameAs: project.github,
                  codeRepository: project.github,
                  programmingLanguage: "TypeScript",
                }
              : {}),
            dateCreated: project.year,
            keywords: project.tags.join(", "),
            creator: { "@id": personId },
            ...(project.image
              ? { image: `${siteConfig.url}${project.image}` }
              : {}),
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />
      <SectionDivider />
      <Hero />
      <SectionDivider />
      <Overview />
      <SectionDivider />
      <ProjectsGrid />
      <SectionDivider />
      <ExperienceTimeline />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <BlogList posts={recentPosts} totalCount={allPosts.length} />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <Contact />
    </>
  );
}
