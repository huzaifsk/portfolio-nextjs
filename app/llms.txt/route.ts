import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { personalData } from "@/data/personal";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";

export const dynamic = "force-static";

/**
 * Serves `/llms.txt` following the llmstxt.org specification so AI search and
 * answer engines (ChatGPT Search, Perplexity, Claude, Gemini) have a clean,
 * authoritative index of this portfolio.
 */
export function GET() {
  const posts = getAllPosts();

  const lines: string[] = [
    `# ${personalData.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Role: ${personalData.role}`,
    `- Location: ${personalData.location}`,
    `- Website: ${siteConfig.url}`,
    `- Full Context: ${siteConfig.url}/llms-full.txt`,
    `- Resume (PDF): ${siteConfig.url}/Huzaif_Shaikh_Resume.pdf`,
    `- RSS Feed: ${siteConfig.url}/feed.xml`,
    `- Sitemap: ${siteConfig.url}/sitemap.xml`,
    `- Email: ${personalData.email}`,
    `- GitHub: ${personalData.social.github}`,
    `- LinkedIn: ${personalData.social.linkedin}`,
    `- X (Twitter): ${personalData.social.twitter}`,
    `- Schedule a Call: ${personalData.social.cal}`,
    "",
    "## Core Focus",
    "",
    "React.js, Next.js (App Router), TypeScript, JavaScript (ES6+), Redux Toolkit, TanStack Query, Tailwind CSS, Radix UI, Node.js, Express.js, MongoDB, Core Web Vitals (LCP, INP, CLS), WCAG 2.1 AA accessibility, technical SEO, design systems, and i18n.",
    "",
    "## Key Pages",
    "",
    `- [Portfolio Home](${siteConfig.url}/): Overview, stack, experience, education, selected work, blog highlights, and contact.`,
    `- [Blog Archive](${siteConfig.url}/blog): Technical articles on React, Next.js, TypeScript, Core Web Vitals, and design systems.`,
    "",
    "## Selected Projects",
    "",
    ...projects.map((project) => {
      const primaryUrl = project.link ?? project.github ?? siteConfig.url;
      const sourceNote = project.github ? ` (Source: ${project.github})` : "";
      return `- [${project.title}](${primaryUrl}): ${project.summary}${sourceNote}`;
    }),
    "",
    "## Experience Summary",
    "",
    ...experiences.map(
      (exp) => `- **${exp.role}**, ${exp.company} (${exp.period}): ${exp.summary}`
    ),
    "",
    "## Education",
    "",
    ...education.map(
      (edu) => `- ${edu.degree} in ${edu.field}, ${edu.institution} (${edu.period})`
    ),
    "",
    "## Technical Articles",
    "",
    ...posts.map(
      (post) =>
        `- [${post.title}](${siteConfig.url}/blog/${post.slug}) (${post.date}, ${post.readingTime}): ${post.excerpt}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
