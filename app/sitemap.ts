import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";

/**
 * Bump this by hand when the page's content meaningfully changes (a new role,
 * a new project, a rewritten bio) rather than computing `new Date()` at build
 * time. A lastModified that silently updates on every deploy, even ones that
 * touch nothing a visitor would notice, tells crawlers nothing useful about
 * actual staleness.
 */
const LAST_CONTENT_UPDATE = new Date("2026-12-21");

export default function sitemap(): MetadataRoute.Sitemap {
  const projectImages = projects
    .filter((project) => project.image)
    .map((project) => `${siteConfig.url}${project.image}`);

  const posts = getAllPosts();
  const latestPostDate =
    posts.length > 0
      ? new Date(posts[0].updated ?? posts[0].date)
      : LAST_CONTENT_UPDATE;

  return [
    {
      url: siteConfig.url,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${siteConfig.url}${siteConfig.ogImage}`,
        `${siteConfig.url}/profile.png`,
        ...projectImages,
      ],
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(post.ogImage ? { images: [`${siteConfig.url}${post.ogImage}`] } : {}),
    })),
  ];
}
