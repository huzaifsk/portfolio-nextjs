import { existsSync, statSync } from "fs";
import { join } from "path";
import { getAllPosts } from "@/lib/mdx";
import { personalData } from "@/data/personal";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getEnclosureXml(ogImage?: string): string {
  if (!ogImage) {
    return "";
  }

  const publicPath = join(process.cwd(), "public", ogImage.replace(/^\//, ""));
  if (!existsSync(publicPath)) {
    return "";
  }

  const byteLength = statSync(publicPath).size;
  const imageUrl = `${siteConfig.url}${ogImage}`;
  return `<enclosure url="${escapeXml(imageUrl)}" length="${byteLength}" type="image/png" />`;
}

export function GET() {
  const posts = getAllPosts();
  const lastBuildDate =
    posts.length > 0
      ? new Date(posts[0].updated ?? posts[0].date).toUTCString()
      : new Date("2026-12-17").toUTCString();

  const itemsXml = posts
    .map((post) => {
      const postUrl = `${siteConfig.url}/blog/${post.slug}`;
      const pubDate = new Date(post.date).toUTCString();
      const categoriesXml = post.tags
        .map((tag) => `<category>${escapeXml(tag)}</category>`)
        .join("");
      const enclosureXml = getEnclosureXml(post.ogImage);

      return [
        "<item>",
        `<title>${escapeXml(post.title)}</title>`,
        `<link>${escapeXml(postUrl)}</link>`,
        `<guid isPermaLink="true">${escapeXml(postUrl)}</guid>`,
        `<pubDate>${escapeXml(pubDate)}</pubDate>`,
        `<description>${escapeXml(post.excerpt)}</description>`,
        enclosureXml,
        categoriesXml,
        "</item>",
      ].join("");
    })
    .join("");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "<channel>",
    `<title>${escapeXml(`${personalData.name} — Blog`)}</title>`,
    `<link>${escapeXml(`${siteConfig.url}/blog`)}</link>`,
    `<description>${escapeXml(siteConfig.description)}</description>`,
    "<language>en-us</language>",
    `<lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `<atom:link href="${escapeXml(`${siteConfig.url}/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "</channel>",
    "</rss>",
  ].join("");

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
