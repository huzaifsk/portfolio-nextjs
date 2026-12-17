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
                className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? "border-[var(--grid-text-primary)] bg-[var(--grid-text-primary)] text-[var(--grid-surface)]"
                    : "border-[var(--grid-border-color)] bg-transparent text-[var(--grid-text-secondary)] hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[var(--grid-border-color)]">
        {filteredPosts.map((post) => (
          <article key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block space-y-2.5 px-5 py-6 transition-colors hover:bg-[var(--grid-surface-elevated)] sm:px-8"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-[var(--grid-text-primary)]">
                  <span>{post.title}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </h2>
                <time
                  dateTime={post.date}
                  className="shrink-0 text-xs tabular-nums text-[var(--grid-text-secondary)] sm:text-sm"
                >
                  {formatShortDate(post.date)}
                </time>
              </div>

              <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--grid-text-secondary)]">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-[var(--grid-text-secondary)]">
                <span>{post.readingTime}</span>
                {post.tags.length > 0 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <ul className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-[var(--grid-border-color)] px-2 py-0.5 text-xs font-medium text-[var(--grid-text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
