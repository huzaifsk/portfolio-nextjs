import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { SocialIcon } from "@/components/social-icons";
import { LiveDot } from "@/components/ui/live-dot";
import { socialLinks } from "@/data/site";

/**
 * No entrance animation here on purpose. This is the first content on the
 * page and the LCP element (the heading). Asymmetric editorial layout:
 * dominant statement paired with a concise monospace metadata ledger.
 */
export function Hero() {
  // Strip emoji so the hero stays strictly monochrome with no extra hues.
  const displayTagline = personalData.tagline
    .replace(/[^\x00-\x7F]/g, "")
    .trim();

  return (
    <section id="home" className="editorial-screen-rule">
      {/* Asymmetric Editorial Identity Grid */}
      <div className="grid grid-cols-1 gap-px border-b border-[var(--grid-border-color)] bg-[var(--grid-border-color)] lg:grid-cols-[1fr_230px]">
        <div className="bg-[var(--grid-surface)] px-5 py-12 sm:px-8 sm:py-16">
          <div className="space-y-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--grid-text-secondary)]">
              00 / Index &mdash; Portfolio
            </p>
            <h1 className="text-heading text-[var(--grid-text-primary)]">
              {displayTagline}
            </h1>

            <p className="text-subheading max-w-[60ch] text-[var(--grid-text-secondary)]">
              {personalData.valueStatement}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-[var(--grid-border-color)] text-xs lg:grid-cols-1">
          <div className="bg-[var(--grid-surface)] px-5 py-4 lg:py-5">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
              Role
            </dt>
            <dd className="mt-1 text-[var(--grid-text-primary)]">
              Frontend Engineer
            </dd>
          </div>
          <div className="bg-[var(--grid-surface)] px-5 py-4 lg:py-5">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
              Status
            </dt>
            <dd className="mt-1 flex items-center gap-2 text-[var(--grid-text-primary)]">
              <LiveDot />
              <span>Available</span>
            </dd>
          </div>
          <div className="bg-[var(--grid-surface)] px-5 py-4 lg:py-5">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
              Experience
            </dt>
            <dd className="mt-1 tabular-nums text-[var(--grid-text-primary)]">
              4+ Years
            </dd>
          </div>
          <div className="bg-[var(--grid-surface)] px-5 py-4 lg:py-5">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
              Focus
            </dt>
            <dd className="mt-1 text-[var(--grid-text-primary)]">
              React / Next.js / TS
            </dd>
          </div>
        </dl>
      </div>

      {/* Contact, Location & Social Grid Row */}
      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] text-xs sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={`mailto:${personalData.email}`}
          aria-label={`Email ${personalData.name} at ${personalData.email}`}
          className="flex min-w-0 items-center gap-2 bg-[var(--grid-surface)] px-5 py-3.5 text-[var(--grid-text-secondary)] transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-6"
        >
          <Mail aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{personalData.email}</span>
        </a>

        {personalData.phone && (
          <a
            href={`tel:${personalData.phone}`}
            aria-label={`Call ${personalData.name} at ${personalData.phone}`}
            className="flex min-w-0 items-center gap-2 bg-[var(--grid-surface)] px-5 py-3.5 text-[var(--grid-text-secondary)] transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-6"
          >
            <Phone aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="tabular-nums">{personalData.phone}</span>
          </a>
        )}

        <div className="flex min-w-0 items-center gap-2 bg-[var(--grid-surface)] px-5 py-3.5 text-[var(--grid-text-secondary)] sm:px-6">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span>{personalData.location}</span>
        </div>

        <div className="flex items-center justify-start gap-4 bg-[var(--grid-surface)] px-5 py-3.5 sm:px-6">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--grid-text-secondary)] transition-colors duration-150 hover:text-[var(--grid-text-primary)]"
              aria-label={`${personalData.name} on ${social.label}`}
            >
              <SocialIcon aria-hidden="true" kind={social.kind} className="size-4" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
