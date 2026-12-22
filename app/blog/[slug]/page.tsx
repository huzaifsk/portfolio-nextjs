import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/mdx";
import { renderMdxContent } from "@/lib/mdx-render";
import { SectionDivider } from "@/components/ui/section-divider";
import { personalData } from "@/data/personal";
import { siteConfig } from "@/data/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;
  const imageUrl = `${siteConfig.url}${post.ogImage ?? siteConfig.ogImage}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: personalData.name, url: siteConfig.url }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonicalUrl,
      title: `${post.title} | ${personalData.name}`,
      description: post.excerpt,
      siteName: siteConfig.name,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [personalData.name],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${post.title} — ${personalData.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | ${personalData.name}`,
      description: post.excerpt,
      site: "@Huzaif__Shaikh",
      creator: "@Huzaif__Shaikh",
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;
  const relatedPosts = getRelatedPosts(post, 2);

  const renderedContent = await renderMdxContent(post.content);
  const canonicalUrl = `${siteConfig.url}/blog/${post.slug}`;
  const imageUrl = `${siteConfig.url}${post.ogImage ?? siteConfig.ogImage}`;
  const modifiedDate = post.updated ?? post.date;
  const wordCount = post.content.trim().split(/\s+/).filter(Boolean).length;
  const minutesMatch = post.readingTime.match(/(\d+)/);
  const readingMinutes = minutesMatch ? Number(minutesMatch[1]) : 1;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}/#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: modifiedDate,
        url: canonicalUrl,
        mainEntityOfPage: canonicalUrl,
        isPartOf: { "@id": `${siteConfig.url}/blog/#blog` },
        image: imageUrl,
        inLanguage: "en-US",
        wordCount,
        timeRequired: `PT${readingMinutes}M`,
        ...(post.tags[0] ? { articleSection: post.tags[0] } : {}),
        keywords: post.tags.join(", "),
        author: {
          "@type": "Person",
          "@id": `${siteConfig.url}/#person`,
          name: personalData.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Person",
          "@id": `${siteConfig.url}/#person`,
          name: personalData.name,
          url: siteConfig.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SectionDivider />

      <article className="editorial-screen-rule">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3.5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All posts
          </Link>

          <a
            href="/feed.xml"
            className="rounded-none border border-[var(--grid-border-color)] px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-[var(--grid-text-secondary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface)] hover:text-[var(--grid-text-primary)]"
          >
            RSS feed
          </a>
        </div>

        <header className="space-y-4 border-b border-[var(--grid-border-color)] px-5 py-8 sm:px-8 sm:py-10">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--grid-text-primary)] sm:text-4xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="max-w-[65ch] text-base leading-relaxed text-[var(--grid-text-secondary)]">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-[var(--grid-text-secondary)] sm:text-sm">
            <time dateTime={post.date} className="tabular-nums">
              {formatPostDate(post.date, "long")}
            </time>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden="true">&middot;</span>
                <span>
                  Updated{" "}
                  <time dateTime={post.updated} className="tabular-nums">
                    {formatPostDate(post.updated, "short")}
                  </time>
                </span>
              </>
            )}
            <span aria-hidden="true">&middot;</span>
            <span>{post.readingTime}</span>
          </div>

          {post.tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5 pt-1">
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
        </header>

        {post.headings.length > 1 && (
          <nav
            aria-label="Table of contents"
            className="border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-5 sm:px-8"
          >
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--grid-text-secondary)]">
              On this page
            </p>
            <ol className="space-y-1.5 text-sm">
              {post.headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="prose prose-zinc dark:prose-invert max-w-none px-5 py-8 sm:px-8 sm:py-10 prose-headings:scroll-mt-14 prose-headings:font-medium prose-headings:tracking-tight prose-a:underline-offset-4 prose-img:rounded-none prose-img:grayscale">
          {renderedContent}
        </div>

        {/* Author & portfolio CTA */}
        <aside className="border-t border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-6 sm:px-8">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[var(--grid-text-primary)]">
              Written by {personalData.name}
            </p>
            <p className="text-sm leading-relaxed text-[var(--grid-text-secondary)]">
              {personalData.role} in {personalData.location} building scalable
              React, Next.js, and TypeScript products with a focus on performance
              and accessibility.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-medium">
              <Link
                href="/#projects"
                className="border border-[var(--grid-border-color)] bg-[var(--grid-surface)] px-3 py-1.5 text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)]"
              >
                Explore selected work
              </Link>
              <Link
                href="/#contact"
                className="border border-[var(--grid-border-color)] px-3 py-1.5 text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface)] hover:text-[var(--grid-text-primary)]"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </aside>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <>
            <SectionDivider />
            <section aria-label="Related articles">
              <h2 className="border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--grid-text-secondary)] sm:px-8">
                Related reading
              </h2>
              <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group bg-[var(--grid-surface)] px-5 py-5 transition-colors hover:bg-[var(--grid-surface-elevated)] sm:px-8"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[var(--grid-text-primary)]">
                        {related.title}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-[var(--grid-text-secondary)] transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
                      />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--grid-text-secondary)]">
                      {related.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        {(newerPost || olderPost) && (
          <nav
            aria-label="More blog posts"
            className="grid grid-cols-1 gap-px border-t border-[var(--grid-border-color)] bg-[var(--grid-border-color)] sm:grid-cols-2"
          >
            <div className="bg-[var(--grid-surface)] px-5 py-5 sm:px-8">
              {newerPost && (
                <Link
                  href={`/blog/${newerPost.slug}`}
                  className="group block space-y-1"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--grid-text-secondary)]">
                    <ArrowLeft aria-hidden="true" className="size-3" />
                    Newer post
                  </span>
                  <p className="text-sm font-medium text-[var(--grid-text-primary)] transition-colors group-hover:text-[var(--grid-text-secondary)]">
                    {newerPost.title}
                  </p>
                </Link>
              )}
            </div>

            <div className="bg-[var(--grid-surface)] px-5 py-5 sm:px-8 sm:text-right">
              {olderPost && (
                <Link
                  href={`/blog/${olderPost.slug}`}
                  className="group inline-block space-y-1"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--grid-text-secondary)]">
                    Older post
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </span>
                  <p className="text-sm font-medium text-[var(--grid-text-primary)] transition-colors group-hover:text-[var(--grid-text-secondary)]">
                    {olderPost.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        )}

        <div className="flex flex-wrap items-center gap-6 border-t border-[var(--grid-border-color)] px-5 py-4 text-sm sm:px-8">
          <Link
            href="/blog"
            className="text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
          >
            View all posts
          </Link>
          <Link
            href="/"
            className="text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
          >
            Back to portfolio
          </Link>
        </div>
      </article>
    </>
  );
}
