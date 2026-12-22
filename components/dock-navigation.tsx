"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Download,
  ExternalLink,
  Home,
  Mail,
  Moon,
  MoreHorizontal,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Dock, DockIcon } from "@/components/ui/dock";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/components/use-hydrated";
import { SocialIcon } from "@/components/social-icons";
import { MantaToggle } from "@/components/MantaToggle";
import {
  hydrateMantaStore,
  setMantaEnabled,
  useMantaState,
} from "@/lib/mantaStore";
import { socialLinks } from "@/data/site";
import { personalData } from "@/data/personal";

const mobilePrimaryLinks = [
  { icon: Home, href: "/#home", label: "Home", external: false },
  { icon: Briefcase, href: "/#projects", label: "Work", external: false },
  {
    icon: Download,
    href: "/Huzaif_Shaikh_Resume.pdf",
    label: "Résumé",
    external: true,
  },
  { icon: Mail, href: "/#contact", label: "Contact", external: false },
] as const;

export function DockNavigation() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();
  const [menuOpen, setMenuOpen] = useState(false);
  const { enabled: mantaEnabled } = useMantaState();

  const navigationItems = [
    { icon: Home, href: "/#home", label: "Home", external: false },
    {
      icon: Download,
      href: "/Huzaif_Shaikh_Resume.pdf",
      label: "Download Résumé",
      external: true,
    },
  ];

  const socialItems = [
    ...socialLinks,
    {
      icon: ExternalLink,
      href: "https://linktr.ee/huzaif_shaikh",
      label: "Linktree",
    },
  ];

  const handleOpenMenu = (open: boolean) => {
    if (open) hydrateMantaStore();
    setMenuOpen(open);
  };

  return (
    <TooltipProvider>
      <nav
        aria-label="Quick dock navigation"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto mb-3 flex justify-center px-2 sm:mb-4 sm:px-4"
      >
        {/* Narrow mobile toolbar (< sm): fits comfortably inside 320px with zero clipping */}
        <div className="pointer-events-auto flex w-full max-w-[340px] items-stretch divide-x divide-[var(--grid-border-color)] rounded-none border border-[var(--grid-border-strong)] bg-[var(--grid-surface)] sm:hidden">
          {mobilePrimaryLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 px-1 font-mono text-[10px] uppercase tracking-wider text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
              >
                <item.icon aria-hidden="true" className="size-4 shrink-0" />
                <span className="leading-none">{item.label}</span>
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 px-1 font-mono text-[10px] uppercase tracking-wider text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
              >
                <item.icon aria-hidden="true" className="size-4 shrink-0" />
                <span className="leading-none">{item.label}</span>
              </Link>
            )
          )}

          <Sheet open={menuOpen} onOpenChange={handleOpenMenu}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="More navigation and settings"
                className="flex min-h-[48px] min-w-[52px] flex-col items-center justify-center gap-0.5 px-2 font-mono text-[10px] uppercase tracking-wider text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--ring)]"
              >
                <MoreHorizontal aria-hidden="true" className="size-4 shrink-0" />
                <span className="leading-none">More</span>
              </button>
            </SheetTrigger>

            <SheetContent
              side="bottom"
              className="rounded-none border-t border-[var(--grid-border-strong)] bg-[var(--grid-surface)] p-0 font-mono text-[var(--grid-text-primary)]"
            >
              <SheetHeader className="border-b border-[var(--grid-border-color)] px-5 py-4 text-left">
                <SheetTitle className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
                  Menu
                </SheetTitle>
                <SheetDescription className="text-xs text-[var(--grid-text-secondary)]">
                  Profiles, theme, and ambient display settings.
                </SheetDescription>
              </SheetHeader>

              <div className="divide-y divide-[var(--grid-border-color)]">
                <div className="grid grid-cols-2 gap-px bg-[var(--grid-border-color)]">
                  <button
                    type="button"
                    onClick={() =>
                      setTheme(resolvedTheme === "dark" ? "light" : "dark")
                    }
                    className="flex min-h-[48px] items-center justify-center gap-2 bg-[var(--grid-surface)] px-4 text-xs uppercase tracking-wider text-[var(--grid-text-primary)] hover:bg-[var(--grid-surface-elevated)]"
                  >
                    {hydrated && resolvedTheme === "dark" ? (
                      <Sun aria-hidden="true" className="size-4" />
                    ) : (
                      <Moon aria-hidden="true" className="size-4" />
                    )}
                    <span>
                      {hydrated && resolvedTheme === "dark" ? "Light" : "Dark"}
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={mantaEnabled}
                    onClick={() => setMantaEnabled(!mantaEnabled)}
                    className="flex min-h-[48px] items-center justify-center gap-2 bg-[var(--grid-surface)] px-4 text-xs uppercase tracking-wider text-[var(--grid-text-primary)] hover:bg-[var(--grid-surface-elevated)]"
                  >
                    <span>Manta: {mantaEnabled ? "On" : "Off"}</span>
                  </button>
                </div>

                <ul className="grid grid-cols-2 gap-px bg-[var(--grid-border-color)]">
                  {socialItems.map((item) => (
                    <li key={item.label} className="bg-[var(--grid-surface)]">
                      <Link
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[48px] items-center justify-center gap-2 px-4 text-xs uppercase tracking-wider text-[var(--grid-text-primary)] hover:bg-[var(--grid-surface-elevated)]"
                      >
                        {"kind" in item ? (
                          <SocialIcon
                            aria-hidden="true"
                            kind={item.kind}
                            className="size-4"
                          />
                        ) : (
                          <item.icon aria-hidden="true" className="size-4" />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop & tablet dock (>= sm) */}
        <Dock direction="middle" className="pointer-events-auto z-50 hidden sm:flex">
          {navigationItems.map((item) => (
            <DockIcon key={item.label}>
              <Tooltip>
                <TooltipTrigger asChild>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-11 rounded-none"
                      )}
                    >
                      <item.icon aria-hidden="true" className="size-4" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "icon" }),
                        "size-11 rounded-none"
                      )}
                    >
                      <item.icon aria-hidden="true" className="size-4" />
                    </Link>
                  )}
                </TooltipTrigger>
                <TooltipContent>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}

          <Separator orientation="vertical" className="h-full" />

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  }
                  aria-label="Toggle Theme"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-11 rounded-none"
                  )}
                >
                  {hydrated && resolvedTheme === "dark" ? (
                    <Sun aria-hidden="true" className="size-4" />
                  ) : (
                    <Moon aria-hidden="true" className="size-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Toggle Theme</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>

          <DockIcon>
            <MantaToggle />
          </DockIcon>

          <Separator orientation="vertical" className="h-full" />

          {socialItems.map((item) => (
            <DockIcon key={item.label}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${personalData.name} on ${item.label}`}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-11 rounded-none"
                    )}
                  >
                    {"kind" in item ? (
                      <SocialIcon
                        aria-hidden="true"
                        kind={item.kind}
                        className="size-4"
                      />
                    ) : (
                      <item.icon aria-hidden="true" className="size-4" />
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </nav>
    </TooltipProvider>
  );
}
