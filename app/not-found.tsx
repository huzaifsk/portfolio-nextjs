import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SectionDivider } from "@/components/ui/section-divider";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The requested page could not be found on Huzaif Shaikh's portfolio. Explore projects, experience, and contact details on the home page.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <SectionDivider />
      <section className="editorial-screen-rule">
      <div className="border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3.5 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--grid-text-secondary)]">
          404 / Error
        </p>
      </div>

      <div className="space-y-6 px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="text-heading text-[var(--grid-text-primary)]">
          Page not found
        </h1>

        <p className="max-w-lg text-normal leading-relaxed text-[var(--grid-text-secondary)]">
          The URL you requested does not exist or may have moved. Head back to
          the portfolio to view selected work, experience, and contact
          information.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/"
            className={cn(buttonVariants({}), "inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em]")}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to portfolio
          </Link>

          <Link
            href="/#projects"
            className={cn(buttonVariants({ variant: "outline" }), "text-xs uppercase tracking-[0.08em]")}
          >
            View selected work
          </Link>

          <Link
            href="/blog"
            className={cn(buttonVariants({ variant: "outline" }), "text-xs uppercase tracking-[0.08em]")}
          >
            Read blog
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
