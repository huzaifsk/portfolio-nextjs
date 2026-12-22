import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";
import { BlogArchive } from "@/components/blog-archive";
import { SectionDivider } from "@/components/ui/section-divider";
import { personalData } from "@/data/personal";
import { siteConfig } from "@/data/site";

const blogTitle = "Blog — React, Next.js & Performance";
const blogDescription =
  "Technical articles by Huzaif Shaikh on React, Next.js, TypeScript, Core Web Vitals, design systems, and scalable frontend web engineering.";

export const metadata: Metadata = {
  title: blogTitle,
  description: blogDescription,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/blog`,
    title: `${blogTitle} | ${personalData.name}`,
    description: blogDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        secureUrl: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${personalData.name} — Blog`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${blogTitle} | ${personalData.name}`,
    description: blogDescription,
    site: "@Huzaif__Shaikh",
    creator: "@Huzaif__Shaikh",
    images: [`${siteConfig.url}${siteConfig.ogImage}`],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteConfig.url}/blog/#blog`,
        url: `${siteConfig.url}/blog`,
        name: `${personalData.name} Blog`,
        description: blogDescription,
        inLanguage: "en-US",
        author: { "@id": `${siteConfig.url}/#person` },
        publisher: { "@id": `${siteConfig.url}/#person` },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          url: `${siteConfig.url}/blog/${post.slug}`,
          image: `${siteConfig.url}${post.ogImage ?? siteConfig.ogImage}`,
          keywords: post.tags.join(", "),
        })),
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

      <section className="editorial-screen-rule">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to portfolio
          </Link>

          <a
            href="/feed.xml"
            className="rounded-none border border-[var(--grid-border-color)] px-2.5 py-1 text-[11px] uppercase tracking-[0.08em] text-[var(--grid-text-secondary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface)] hover:text-[var(--grid-text-primary)]"
          >
            RSS feed
          </a>
        </div>

        <div className="space-y-3 px-5 py-8 sm:px-8 sm:py-10">
          <h1 className="text-heading text-[var(--grid-text-primary)]">Blog</h1>
          <p className="max-w-2xl text-subheading text-[var(--grid-text-secondary)]">
            Notes on React, Next.js, TypeScript, Core Web Vitals, and building
            accessible frontend architecture.
          </p>
        </div>

        <SectionDivider />

        <BlogArchive posts={posts} />
      </section>
    </>
  );
}
