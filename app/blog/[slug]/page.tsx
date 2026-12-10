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
        image: imageUrl,
        inLanguage: "en-US",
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

      <article className="pt-8 sm:pt-12 pb-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            All posts
          </Link>

          <a
            href="/feed.xml"
            className="text-xs text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
          >
            RSS feed
          </a>
        </div>

        <header className="mb-8 space-y-4 border-b border-gray-200 pb-8 dark:border-gray-800">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-4xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="max-w-[65ch] text-base leading-relaxed text-gray-600 dark:text-gray-400">
              {post.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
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
                  className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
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
            className="mb-10 rounded-lg border border-gray-200 bg-gray-50/60 p-4 dark:border-gray-800 dark:bg-zinc-950"
          >
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              On this page
            </p>
            <ol className="space-y-1.5 text-sm">
              {post.headings.map((heading) => (
                <li key={heading.id}>
                  <a
                    href={`#${heading.id}`}
                    className="text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="prose prose-zinc dark:prose-invert max-w-none prose-headings:scroll-mt-8 prose-headings:font-semibold prose-headings:tracking-tight prose-a:underline-offset-4 prose-img:rounded-lg">
          {renderedContent}
        </div>

        {/* Author & portfolio CTA */}
        <aside className="mt-14 rounded-xl border border-gray-200 p-5 dark:border-gray-800">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-black dark:text-white">
              Written by {personalData.name}
            </p>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              {personalData.role} in {personalData.location} building scalable
              React, Next.js, and TypeScript products with a focus on performance
              and accessibility.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
              <Link
                href="/#projects"
                className="text-black underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-black dark:text-white dark:decoration-gray-700 dark:hover:decoration-white"
              >
                Explore selected work
              </Link>
              <Link
                href="/#contact"
                className="text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </aside>

        {/* Related articles */}
        {relatedPosts.length > 0 && (
          <section
            aria-label="Related articles"
            className="mt-12 space-y-4 border-t border-gray-200 pt-8 dark:border-gray-800"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Related reading
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group rounded-lg border border-gray-200 p-4 transition-colors hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-black transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                      {related.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 shrink-0 text-gray-400 transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
                    />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(newerPost || olderPost) && (
          <nav
            aria-label="More blog posts"
            className="mt-12 grid gap-4 border-t border-gray-200 pt-8 dark:border-gray-800 sm:grid-cols-2"
          >
            <div>
              {newerPost && (
                <Link
                  href={`/blog/${newerPost.slug}`}
                  className="group block space-y-1"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    <ArrowLeft aria-hidden="true" className="size-3" />
                    Newer post
                  </span>
                  <p className="text-sm font-medium text-black transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                    {newerPost.title}
                  </p>
                </Link>
              )}
            </div>

            <div className="sm:text-right">
              {olderPost && (
                <Link
                  href={`/blog/${olderPost.slug}`}
                  className="group inline-block space-y-1"
                >
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                    Older post
                    <ArrowRight aria-hidden="true" className="size-3" />
                  </span>
                  <p className="text-sm font-medium text-black transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-gray-300">
                    {olderPost.title}
                  </p>
                </Link>
              )}
            </div>
          </nav>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-gray-200 pt-6 text-sm dark:border-gray-800">
          <Link
            href="/blog"
            className="text-gray-600 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:text-gray-400 dark:decoration-gray-700 dark:hover:text-white dark:hover:decoration-white"
          >
            View all posts
          </Link>
          <Link
            href="/"
            className="text-gray-600 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:text-gray-400 dark:decoration-gray-700 dark:hover:text-white dark:hover:decoration-white"
          >
            Back to portfolio
          </Link>
        </div>
      </article>
    </>
  );
}
