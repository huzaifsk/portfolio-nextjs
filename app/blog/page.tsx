import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";
import { BlogArchive } from "@/components/blog-archive";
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
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url: `${siteConfig.url}/blog/${post.slug}`,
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

      <section className="pt-8 sm:pt-12 pb-12 space-y-10">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to portfolio
            </Link>

            <a
              href="/feed.xml"
              className="text-xs text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
            >
              RSS feed
            </a>
          </div>

          <div className="space-y-3">
            <h1 className="text-heading text-black dark:text-white">Blog</h1>
            <p className="max-w-2xl text-subheading text-gray-600 dark:text-gray-400">
              Notes on React, Next.js, TypeScript, Core Web Vitals, and building
              accessible frontend architecture.
            </p>
          </div>
        </div>

        <BlogArchive posts={posts} />
      </section>
    </>
  );
}
