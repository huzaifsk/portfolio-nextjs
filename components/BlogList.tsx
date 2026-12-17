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
    <section id="blog" className="editorial-screen-rule">
      <SectionHeading
        action={
          <Link
            href="/blog"
            className="group/more inline-flex items-center gap-1 text-xs font-medium text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
          >
            <span>See all ({allCount})</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        }
      >
        Blog
      </SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.06}>
            <article>
              <Link
                href={`/blog/${post.slug}`}
                className="group block space-y-2.5 px-5 py-6 transition-colors hover:bg-[var(--grid-surface-elevated)] sm:px-8"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="inline-flex items-center gap-1.5 text-base font-semibold tracking-tight text-[var(--grid-text-primary)]">
                    <span>{post.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-px group-hover:-translate-y-px group-hover:opacity-100 motion-reduce:transition-none"
                    />
                  </h3>
                  <time
                    dateTime={post.date}
                    className="shrink-0 text-xs tabular-nums text-[var(--grid-text-secondary)] sm:text-sm"
                  >
                    {formatPostDate(post.date, "short")}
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
          </Reveal>
        ))}

        <div className="px-5 py-4 sm:px-8">
          <Link
            href="/blog"
            className="group/more inline-flex items-center gap-1.5 text-sm font-medium text-[var(--grid-text-primary)] transition-colors hover:text-[var(--grid-text-secondary)]"
          >
            <span>See more{allCount > posts.length ? ` (${allCount} posts)` : ""}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
