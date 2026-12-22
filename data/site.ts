import type { Metadata, Viewport } from "next";
import { personalData } from "@/data/personal";

export const siteConfig = {
  name: "Huzaif Shaikh Portfolio",
  title: "Huzaif Shaikh — Frontend Software Engineer | React & Next.js",
  description:
    "Huzaif Shaikh, Frontend Software Engineer in Mumbai, building fast, accessible React, Next.js, and TypeScript products with measurable business impact.",
  url: "https://huzaif-shaikh-portfolio.vercel.app",
  ogImage: "/og-image.png",
  googleSiteVerification: "b6Ovg7iKULZySd4EReRLdp--ONIqfyxQt6evbiHZ_MU",
  claveSiteVerification: "2dadl0k4vaqmdqh9amkt",
  keywords: [
    "Huzaif Shaikh",
    "frontend software engineer",
    "react developer",
    "next.js developer",
    "next.js portfolio",
    "typescript developer",
    "web performance engineer",
    "frontend engineer mumbai",
    "accessible web development",
  ],
} as const;

export const socialLinks = [
  {
    label: "GitHub",
    href: personalData.social.github,
    kind: "github" as const,
  },
  {
    label: "LinkedIn",
    href: personalData.social.linkedin,
    kind: "linkedin" as const,
  },
  {
    label: "X",
    href: personalData.social.twitter,
    kind: "x" as const,
  },
] as const;

export const metadataBase = new URL(siteConfig.url);

export const defaultViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase,
  title: {
    default: siteConfig.title,
    template: `%s | ${personalData.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: personalData.name, url: siteConfig.url }],
  creator: personalData.name,
  publisher: personalData.name,
  category: "technology",
  verification: {
    google: siteConfig.googleSiteVerification,
    other: {
      "clave-site-verification": siteConfig.claveSiteVerification,
    },
  },
  manifest: "/site.webmanifest",
  /*
    No manual `icons` here. app/icon.tsx and app/apple-icon.png are Next.js
    file-convention routes that inject <link rel="icon"> and
    <link rel="apple-touch-icon"> automatically (declaring `icons` manually
    would suppress app/icon.tsx). Static /favicon.ico, /favicon-32x32.png, and
    /apple-touch-icon.png also live in public/ for direct crawler requests.
  */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": `${siteConfig.url}/feed.xml`,
      "text/plain": `${siteConfig.url}/llms.txt`,
    },
  },
  /*
    Use a static 1200x630 PNG (/og-image.png) for Open Graph and Twitter cards
    so WhatsApp, LinkedIn, X, Slack, Discord, and iMessage always receive a
    clean .png URL with zero serverless cold start or query-string issues.
  */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        secureUrl: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${personalData.name} — ${personalData.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    site: "@Huzaif__Shaikh",
    creator: "@Huzaif__Shaikh",
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${personalData.name} — ${personalData.role}`,
      },
    ],
  },
};
