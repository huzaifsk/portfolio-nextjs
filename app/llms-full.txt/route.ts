import { education } from "@/data/education";
import { experiences } from "@/data/experience";
import { personalData } from "@/data/personal";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";

export const dynamic = "force-static";

/**
 * Serves `/llms-full.txt`: a complete plain-text Markdown dossier including
 * biography, detailed experience, projects, education, and full blog articles
 * so LLM retrieval pipelines can read authoritative facts in a single request.
 */
export function GET() {
  const posts = getAllPosts();

  const sections: string[] = [
    `# ${personalData.name} — ${personalData.role}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Contact & Profiles",
    "",
    `- Website: ${siteConfig.url}`,
    `- Location: ${personalData.location}`,
    `- Email: ${personalData.email}`,
    `- Phone: ${personalData.phone}`,
    `- GitHub: ${personalData.social.github}`,
    `- LinkedIn: ${personalData.social.linkedin}`,
    `- X (Twitter): ${personalData.social.twitter}`,
    `- Cal.com: ${personalData.social.cal}`,
    `- Resume PDF: ${siteConfig.url}/Huzaif_Shaikh_Resume.pdf`,
    "",
    "## Biography",
    "",
    ...personalData.bio.flatMap((paragraph) => [paragraph, ""]),
    "## Experience",
    "",
    ...experiences.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      "",
      exp.summary,
      "",
      `Impact: ${exp.impact}`,
      "",
      ...exp.responsibilities.map((item) => `- ${item}`),
      "",
      `Technologies: ${exp.technologies.join(", ")}`,
      "",
    ]),
    "## Selected Projects",
    "",
    ...projects.flatMap((project) => [
      `### ${project.title} (${project.year})`,
      "",
      `- Summary: ${project.summary}`,
      `- Role: ${project.role}`,
      `- Impact: ${project.impact}`,
      ...(project.link ? [`- Live Site: ${project.link}`] : []),
      ...(project.github ? [`- Source Code: ${project.github}`] : []),
      `- Tags: ${project.tags.join(", ")}`,
      "",
      project.description,
      "",
      ...project.highlights.map((item) => `- ${item}`),
      "",
    ]),
    "## Education",
    "",
    ...education.flatMap((edu) => [
      `### ${edu.degree}, ${edu.field} — ${edu.institution} (${edu.period})`,
      ...(edu.description ? ["", edu.description] : []),
      ...(edu.tags && edu.tags.length > 0
        ? ["", `Areas: ${edu.tags.join(", ")}`]
        : []),
      "",
    ]),
    "## Articles",
    "",
    ...posts.flatMap((post) => [
      `### ${post.title}`,
      "",
      `- URL: ${siteConfig.url}/blog/${post.slug}`,
      `- Published: ${post.date}`,
      ...(post.updated ? [`- Updated: ${post.updated}`] : []),
      `- Reading Time: ${post.readingTime}`,
      `- Tags: ${post.tags.join(", ")}`,
      `- Summary: ${post.excerpt}`,
      "",
      post.content.trim(),
      "",
      "---",
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
