import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { SocialIcon } from "@/components/social-icons";
import { socialLinks } from "@/data/site";

/**
 * No entrance animation here on purpose. This is the first content on the
 * page and the LCP element (the heading) - wrapping it in a motion Reveal
 * meant it server-rendered at opacity:0 and stayed invisible until client JS
 * downloaded, hydrated, and ran the fade-in. Render it plainly instead,
 * visible immediately, no JS dependency.
 */
export function Hero() {
  return (
    <section id="home" className="editorial-screen-rule">
      {/* Identity Block */}
      <div className="border-b border-[var(--grid-border-color)] px-5 py-10 sm:px-8 sm:py-14">
        <div className="space-y-4 sm:space-y-5">
          <h1 className="text-heading text-[var(--grid-text-primary)]">
            {personalData.tagline}
          </h1>

          <p className="text-subheading max-w-3xl text-[var(--grid-text-secondary)]">
            {personalData.valueStatement}
          </p>
        </div>
      </div>

      {/* Contact, Location & Social Grid Row */}
      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] text-xs sm:grid-cols-2 sm:text-sm lg:grid-cols-4">
        <a
          href={`mailto:${personalData.email}`}
          aria-label={`Email ${personalData.name} at ${personalData.email}`}
          className="flex min-w-0 items-center gap-2 bg-[var(--grid-surface)] px-5 py-3.5 text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-6"
        >
          <Mail aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{personalData.email}</span>
        </a>

        {personalData.phone && (
          <a
            href={`tel:${personalData.phone}`}
            aria-label={`Call ${personalData.name} at ${personalData.phone}`}
            className="flex min-w-0 items-center gap-2 bg-[var(--grid-surface)] px-5 py-3.5 text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-6"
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
              className="text-[var(--grid-text-secondary)] transition-colors hover:text-[var(--grid-text-primary)]"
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
