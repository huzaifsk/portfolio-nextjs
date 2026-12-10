import { readFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogHeading, BlogPost } from "@/types/blog";

const postsDirectory = join(process.cwd(), "content/blog");
const publicOgBlogDirectory = join(process.cwd(), "public/og/blog");
const SAFE_SLUG_PATTERN = /^[a-z0-9-]+$/i;

function slugifyHeading(text: string, seen: Map<string, number>): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s/g, "-");

  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

function extractHeadings(markdown: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  const seen = new Map<string, number>();
  let inCodeFence = false;

  for (const line of markdown.split("\n")) {
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) {
      continue;
    }

    const match = line.match(/^##\s+(.+)$/);
    if (!match) {
      continue;
    }

    const cleanText = match[1]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/`/g, "")
      .trim();

    if (cleanText) {
      headings.push({
        id: slugifyHeading(cleanText, seen),
        text: cleanText,
      });
    }
  }

  return headings;
}

function resolvePostOgImage(slug: string): string | undefined {
  const candidate = join(publicOgBlogDirectory, `${slug}.png`);
  return existsSync(candidate) ? `/og/blog/${slug}.png` : undefined;
}

function parsePostFile(slug: string, fileContents: string): BlogPost {
  const { data, content } = matter(fileContents);
  const cleanContent = content.replace(/^\s*#\s+[^\n]+\n+/, "");
  const stats = readingTime(cleanContent);

  return {
    slug,
    title: typeof data.title === "string" && data.title.trim() ? data.title : slug,
    date: typeof data.date === "string" ? data.date : "2026-01-01",
    updated: typeof data.updated === "string" ? data.updated : undefined,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: stats.text,
    ogImage: resolvePostOgImage(slug),
    headings: extractHeadings(cleanContent),
    content: cleanContent,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = join(postsDirectory, fileName);
      const fileContents = readFileSync(fullPath, "utf8");
      return parsePostFile(slug, fileContents);
    });

  return allPostsData.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!SAFE_SLUG_PATTERN.test(slug)) {
    return null;
  }

  try {
    const fullPath = join(postsDirectory, `${slug}.mdx`);
    const fileContents = readFileSync(fullPath, "utf8");
    return parsePostFile(slug, fileContents);
  } catch {
    return null;
  }
}

export function getRelatedPosts(currentPost: BlogPost, limit = 2): BlogPost[] {
  const currentTags = new Set(currentPost.tags.map((t) => t.toLowerCase()));

  return getAllPosts()
    .filter((post) => post.slug !== currentPost.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((t) =>
        currentTags.has(t.toLowerCase())
      ).length;
      return { post, sharedTags };
    })
    .sort((a, b) => {
      if (b.sharedTags !== a.sharedTags) {
        return b.sharedTags - a.sharedTags;
      }
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    })
    .slice(0, limit)
    .map((entry) => entry.post);
}

export function formatPostDate(
  date: string,
  month: "short" | "long" = "short"
): string {
  return new Date(date).toLocaleDateString("en-US", {
    month,
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
