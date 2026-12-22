import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LiveDot } from "@/components/ui/live-dot";
import { personalData } from "@/data/personal";
import { cn } from "@/lib/utils";

const HERO_FIGURES = [
  { value: "4+", label: "Years experience" },
  { value: "52", label: "React components" },
  { value: "9 KB", label: "Monitoring SDK (brotli)" },
  { value: "15+", label: "Websites delivered" },
] as const;

/**
 * No entrance animation here on purpose: this is the LCP block and must
 * server-render at full opacity immediately.
 */
export function Hero() {
  return (
    <section id="home" className="editorial-screen-rule">
      <div className="border-b border-[var(--grid-border-color)] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-none border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] sm:h-14 sm:w-14">
                <Image
                  src="/profile.png"
                  alt={`${personalData.name} portrait`}
                  width={56}
                  height={56}
                  priority
                  className="h-full w-full object-cover grayscale contrast-110"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--grid-text-secondary)]">
                  00 / Portfolio &mdash; {personalData.location}
                </p>
                <p className="flex items-center gap-2 font-mono text-xs text-[var(--grid-text-primary)]">
                  <LiveDot />
                  <span>{personalData.role}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-heading text-[var(--grid-text-primary)]">
                {personalData.tagline}
              </h1>

              <p className="text-subheading max-w-[62ch] text-[var(--grid-text-primary)]">
                {personalData.valueStatement}
              </p>

              <p className="text-sm text-[var(--grid-text-secondary)]">
                {personalData.availability}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#projects"
                className={cn(
                  buttonVariants({}),
                  "min-h-[44px] gap-2 px-5 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <span>View my work</span>
                <ArrowDownRight aria-hidden="true" className="size-4" />
              </Link>

              <a
                href="/Huzaif_Shaikh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "min-h-[44px] gap-2 px-5 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <Download aria-hidden="true" className="size-4" />
                <span>Download résumé</span>
              </a>

              <Link
                href="/#contact"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "min-h-[44px] gap-2 px-5 text-xs uppercase tracking-[0.08em]"
                )}
              >
                <Mail aria-hidden="true" className="size-4" />
                <span>Let&apos;s talk</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Four figures in one row on desktop, wrapping cleanly to 2x2 on mobile */}
      <dl className="grid grid-cols-2 gap-px bg-[var(--grid-border-color)] lg:grid-cols-4">
        {HERO_FIGURES.map((figure) => (
          <div
            key={figure.label}
            className="bg-[var(--grid-surface)] px-5 py-5 sm:px-8 sm:py-6"
          >
            <dt className="font-mono text-2xl font-medium tabular-nums tracking-tight text-[var(--grid-text-primary)] sm:text-3xl">
              {figure.value}
            </dt>
            <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--grid-text-secondary)]">
              {figure.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
