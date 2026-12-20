import { Contact } from "@/components/Contact";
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
          "TanStack Query",
          "Tailwind CSS",
          "Radix UI",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Web Performance",
          "Core Web Vitals",
          "Web Accessibility (WCAG 2.1 AA)",
          "Technical SEO",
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
        dateModified: "2026-12-21",
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: "Selected Projects by Huzaif Shaikh",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            abstract: project.summary,
            url: project.link ?? project.github ?? siteConfig.url,
            ...(project.github ? { sameAs: project.github } : {}),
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
      <Skills />
      <SectionDivider />
      <ExperienceTimeline />
      <SectionDivider />
      <Education />
      <SectionDivider />
      <ProjectsGrid />
      <SectionDivider />
      <BlogList posts={recentPosts} totalCount={allPosts.length} />
      <SectionDivider />
      <Contact />
    </>
  );
}
