import { ReactNode } from "react";
import Link from "next/link";
import { DeferredDock } from "@/components/deferred-dock";
import { personalData } from "@/data/personal";

const navLinks = [
  { href: "/#about", label: "About", hideOnMobile: true },
  { href: "/#experience", label: "Experience", hideOnMobile: true },
  { href: "/#projects", label: "Work", hideOnMobile: false },
  { href: "/blog", label: "Blog", hideOnMobile: false },
  { href: "/#contact", label: "Contact", hideOnMobile: true },
] as const;

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-[var(--grid-surface)] pb-24 text-[var(--grid-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[var(--grid-border-color)] focus:bg-[var(--grid-surface)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--grid-text-primary)]"
      >
        Skip to main content
      </a>

      <header className="editorial-screen-rule bg-[var(--grid-surface)]">
        <div className="mx-auto max-w-3xl border-x border-[var(--grid-border-color)] md:max-w-4xl">
          <nav
            aria-label="Primary navigation"
            className="flex h-11 items-stretch justify-between text-xs sm:text-sm"
          >
            <Link
              href="/"
              className="flex shrink-0 items-center border-r border-[var(--grid-border-color)] px-4 font-medium tracking-tight text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)] sm:px-6"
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
                    className="flex items-center px-3.5 text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:px-4"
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
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-px border-x border-[var(--grid-border-color)] bg-[var(--grid-border-color)] sm:grid-cols-[1fr_auto] md:max-w-4xl">
          <div className="bg-[var(--grid-surface)] px-5 py-4 text-xs text-[var(--grid-text-secondary)] sm:px-8">
            &copy; 2026 {personalData.name} &middot; {personalData.location}
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex items-stretch divide-x divide-[var(--grid-border-color)] bg-[var(--grid-surface)] text-xs text-[var(--grid-text-secondary)]"
          >
            <a
              href="/Huzaif_Shaikh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-4 py-3 transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:py-4"
            >
              Resume
            </a>
            <a
              href="/feed.xml"
              className="flex items-center px-4 py-3 transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:py-4"
            >
              RSS
            </a>
            <Link
              href="/#home"
              className="flex items-center px-4 py-3 transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)] sm:py-4"
            >
              Top
            </Link>
          </nav>
        </div>
      </footer>

      <DeferredDock />
    </div>
  );
}
