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
    <div className="space-y-10">
      {allTags.length > 0 && (
        <div
          role="group"
          aria-label="Filter articles by topic"
          className="flex flex-wrap gap-2"
        >
          {["All", ...allTags].map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTag(tag)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-8">
        {filteredPosts.map((post, index) => (
          <article
            key={post.slug}
            className={
              index > 0
                ? "border-t border-gray-200 pt-8 dark:border-gray-800"
                : undefined
            }
          >
            <Link
              href={`/blog/${post.slug}`}
              className="group block space-y-2.5"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-black transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                  <span>{post.title}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </h2>
                <time
                  dateTime={post.date}
                  className="shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-500 sm:text-sm"
                >
                  {formatShortDate(post.date)}
                </time>
              </div>

              <p className="max-w-[65ch] text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-gray-500 dark:text-gray-500">
                <span>{post.readingTime}</span>
                {post.tags.length > 0 && (
                  <>
                    <span aria-hidden="true">&middot;</span>
                    <ul className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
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
