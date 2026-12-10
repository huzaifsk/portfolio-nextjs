import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/types/blog";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatPostDate } from "@/lib/mdx";

interface BlogListProps {
  posts: BlogPost[];
  totalCount?: number;
}

export function BlogList({ posts, totalCount }: BlogListProps) {
  if (posts.length === 0) {
    return null;
  }

  const allCount = totalCount ?? posts.length;

  return (
    <section id="blog" className="py-12 sm:py-14 lg:py-16">
      <Reveal className="space-y-8 sm:space-y-10">
        <SectionHeading>Blog</SectionHeading>

        <div className="space-y-8">
          {posts.map((post, index) => (
            <Reveal
              key={post.slug}
              delay={index * 0.08}
              className={
                index > 0
                  ? "border-t border-gray-200 pt-8 dark:border-gray-800"
                  : undefined
              }
            >
              <article>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block space-y-2.5"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="inline-flex items-center gap-1.5 text-base font-semibold tracking-tight text-black transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                      <span>{post.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100 motion-reduce:transition-none"
                      />
                    </h3>
                    <time
                      dateTime={post.date}
                      className="shrink-0 text-xs tabular-nums text-gray-500 dark:text-gray-500 sm:text-sm"
                    >
                      {formatPostDate(post.date, "short")}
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
            </Reveal>
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/blog"
            className="group/more inline-flex items-center gap-1.5 text-sm font-medium text-black underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-black dark:text-white dark:decoration-gray-700 dark:hover:decoration-white"
          >
            <span>See more{allCount > posts.length ? ` (${allCount} posts)` : ""}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
