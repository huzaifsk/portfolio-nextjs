import { ReactNode } from "react";
import Link from "next/link";
import { DeferredDock } from "@/components/deferred-dock";
import { SocialIcon } from "@/components/social-icons";
import { personalData } from "@/data/personal";
import { socialLinks } from "@/data/site";

const navLinks = [
  { href: "/#about", label: "About", hideOnMobile: true },
  { href: "/#experience", label: "Experience", hideOnMobile: true },
  { href: "/#projects", label: "Work", hideOnMobile: false },
  { href: "/blog", label: "Blog", hideOnMobile: false },
  { href: "/#contact", label: "Contact", hideOnMobile: true },
] as const;

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[var(--grid-surface)] pb-28 text-[var(--grid-text-primary)] sm:pb-24">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-none focus:border focus:border-[var(--grid-border-strong)] focus:bg-[var(--grid-surface)] focus:px-3 focus:py-2 focus:text-xs focus:uppercase focus:tracking-wider focus:text-[var(--grid-text-primary)]"
      >
        Skip to main content
      </a>

      <header className="editorial-screen-rule bg-[var(--grid-surface)]">
        <div className="mx-auto max-w-3xl border-x border-[var(--grid-border-color)] md:max-w-4xl">
          <nav
            aria-label="Primary navigation"
            className="flex h-11 items-stretch justify-between font-mono text-[11px] uppercase tracking-[0.1em]"
          >
            <Link
              href="/"
              className="flex shrink-0 items-center border-r border-[var(--grid-border-color)] px-4 font-medium text-[var(--grid-text-primary)] transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] sm:px-6"
            >
              {personalData.name}
            </Link>

            <ul className="flex items-stretch divide-x divide-[var(--grid-border-color)] border-l border-[var(--grid-border-color)]">
              {navLinks.map((item) => (
                <li
                  key={item.href}
                  className={item.hideOnMobile ? "hidden sm:flex" : "flex"}
                >
                  <Link
                    href={item.href}
                    className="flex items-center px-3.5 text-[var(--grid-text-secondary)] transition-colors duration-150 hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-3xl border-x border-[var(--grid-border-color)] bg-[var(--grid-surface)] font-normal md:max-w-4xl"
      >
        {children}
      </main>

      <footer className="editorial-screen-rule bg-[var(--grid-surface)]">
        <div className="mx-auto border-x border-[var(--grid-border-color)] max-w-3xl md:max-w-4xl">
          <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] md:grid-cols-[1.55fr_1fr]">
            <div className="flex flex-col justify-between gap-6 bg-[var(--grid-surface)] px-5 py-8 sm:px-8">
              <div className="space-y-3">
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
                  {personalData.name}
                </p>
                <p className="max-w-[44ch] text-xs leading-relaxed text-[var(--grid-text-secondary)]">
                  Frontend software engineer focused on React, Next.js, TypeScript,
                  performance, and accessible interfaces.
                </p>
              </div>

              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${personalData.name} on ${social.label}`}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-transparent text-[var(--grid-text-secondary)] transition-colors duration-150 hover:border-[var(--grid-border-color)] hover:text-[var(--grid-text-primary)]"
                  >
                    <SocialIcon aria-hidden="true" kind={social.kind} className="size-4" />
                  </Link>
                ))}
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="grid grid-cols-2 gap-px bg-[var(--grid-border-color)] text-xs"
            >
              <div className="space-y-3 bg-[var(--grid-surface)] px-5 py-8 sm:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
                  Index
                </p>
                <ul className="space-y-2 font-mono text-[var(--grid-text-secondary)]">
                  <li>
                    <Link href="/#projects" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      Work
                    </Link>
                  </li>
                  <li>
                    <Link href="/#experience" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      Experience
                    </Link>
                  </li>
                  <li>
                    <Link href="/#about" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 bg-[var(--grid-surface)] px-5 py-8 sm:px-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
                  Links
                </p>
                <ul className="space-y-2 font-mono text-[var(--grid-text-secondary)]">
                  <li>
                    <a
                      href="/Huzaif_Shaikh_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--grid-text-primary)]"
                    >
                      Resume
                    </a>
                  </li>
                  <li>
                    <a
                      href="/feed.xml"
                      className="transition-colors hover:text-[var(--grid-text-primary)]"
                    >
                      RSS Feed
                    </a>
                  </li>
                  <li>
                    <a
                      href="/llms.txt"
                      className="transition-colors hover:text-[var(--grid-text-primary)]"
                    >
                      llms.txt
                    </a>
                  </li>
                  <li>
                    <Link href="/#contact" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/#home" className="transition-colors hover:text-[var(--grid-text-primary)]">
                      Top
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--grid-border-color)] px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-secondary)] sm:px-8">
            <span>&copy; 2026 {personalData.name}</span>
            <span>{personalData.location} &middot; Mobula Birostris Glyph Field</span>
          </div>
        </div>
      </footer>

      <DeferredDock />
    </div>
  );
}
