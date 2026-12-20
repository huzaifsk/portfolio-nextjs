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
        index="06"
        action={
          <Link
            href="/blog"
            className="group/more inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-secondary)] transition-colors duration-150 hover:text-[var(--grid-text-primary)]"
          >
            <span>All ({allCount})</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-150 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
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
                className="group grid grid-cols-1 gap-2 px-5 py-6 transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] sm:grid-cols-[136px_1fr_auto] sm:items-start sm:gap-6 sm:px-8"
              >
                <time
                  dateTime={post.date}
                  className="shrink-0 text-[11px] uppercase tabular-nums tracking-[0.08em] text-[var(--grid-text-secondary)] sm:pt-1"
                >
                  {formatPostDate(post.date, "short")}
                </time>

                <div className="min-w-0 space-y-2.5">
                  <h3 className="text-sm font-medium leading-snug text-[var(--grid-text-primary)] sm:text-base">
                    {post.title}
                  </h3>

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
          </Reveal>
        ))}

        <div className="px-5 py-4 sm:px-8">
          <Link
            href="/blog"
            className="group/more inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.1em] text-[var(--grid-text-primary)] transition-colors duration-150 hover:text-[var(--grid-text-secondary)]"
          >
            <span>See more{allCount > posts.length ? ` (${allCount} posts)` : ""}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform duration-150 ease-out group-hover/more:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
