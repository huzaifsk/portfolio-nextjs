import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

/**
 * Bump this by hand when the page's content meaningfully changes (a new role,
 * a new project, a rewritten bio) rather than computing `new Date()` at build
 * time. A lastModified that silently updates on every deploy, even ones that
 * touch nothing a visitor would notice, tells crawlers nothing useful about
 * actual staleness.
 */
const LAST_CONTENT_UPDATE = new Date("2026-12-10");

export default function sitemap(): MetadataRoute.Sitemap {
  const projectImages = projects
    .filter((project) => project.image)
    .map((project) => `${siteConfig.url}${project.image}`);

  return [
    {
      url: siteConfig.url,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteConfig.url}${siteConfig.ogImage}`, ...projectImages],
    },
  ];
}
