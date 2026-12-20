"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types/blog";

function formatShortDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogArchive({ posts }: { posts: BlogPost[] }) {
  const [activeTag, setActiveTag] = useState<string>("All");

  const allTags = Array.from(new Set(posts.flatMap((post) => post.tags)));
  const filteredPosts =
    activeTag === "All"
      ? posts
      : posts.filter((post) => post.tags.includes(activeTag));

  return (
    <div>
      {allTags.length > 0 && (
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap gap-1.5 border-b border-[var(--grid-border-color)] px-5 py-4 sm:px-8"
        >
          {["All", ...allTags].map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTag(tag)}
                className={`rounded-none border px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--grid-border-color)] bg-transparent text-[var(--grid-text-secondary)] hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      {filteredPosts.length === 0 ? (
        <div className="px-5 py-12 text-xs uppercase tracking-wider text-[var(--grid-text-secondary)] sm:px-8">
          No posts match the selected topic.
        </div>
      ) : (
        <div className="divide-y divide-[var(--grid-border-color)]">
          {filteredPosts.map((post) => (
            <article key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-1 gap-2 px-5 py-6 transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] sm:grid-cols-[136px_1fr_auto] sm:items-start sm:gap-6 sm:px-8"
              >
                <time
                  dateTime={post.date}
                  className="shrink-0 text-[11px] uppercase tabular-nums tracking-[0.08em] text-[var(--grid-text-secondary)] sm:pt-1"
                >
                  {formatShortDate(post.date)}
                </time>

                <div className="min-w-0 space-y-2.5">
                  <h2 className="text-base font-medium leading-snug text-[var(--grid-text-primary)]">
                    {post.title}
                  </h2>

                  <p className="max-w-[60ch] text-xs leading-relaxed text-[var(--grid-text-secondary)] sm:text-sm">
                    {post.excerpt}
                  </p>

                  {post.tags.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5 pt-0.5">
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-none border border-[var(--grid-border-color)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--grid-text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--grid-text-secondary)] sm:flex-col sm:items-end sm:pt-1">
                  <span className="tabular-nums">{post.readingTime}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-px group-hover:-translate-y-px motion-reduce:transition-none"
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
