import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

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
    <section className="py-16 sm:py-24">
      <div className="space-y-6">
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
          404 Error
        </p>

        <h1 className="text-heading text-black dark:text-white">
          Page not found
        </h1>

        <p className="max-w-lg text-normal text-gray-600 dark:text-gray-400 leading-relaxed">
          The URL you requested does not exist or may have moved. Head back to
          the portfolio to view selected work, experience, and contact
          information.
        </p>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to portfolio
          </Link>

          <Link
            href="/#projects"
            className="text-sm font-medium text-gray-600 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:text-gray-400 dark:decoration-gray-700 dark:hover:text-white dark:hover:decoration-white"
          >
            View selected work
          </Link>

          <Link
            href="/#contact"
            className="text-sm font-medium text-gray-600 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:text-gray-400 dark:decoration-gray-700 dark:hover:text-white dark:hover:decoration-white"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </section>
  );
}
