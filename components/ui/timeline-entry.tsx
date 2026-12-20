import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export interface TimelineEntryProps {
  logoSrc: string;
  logoAlt: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Vertical drop from the top of the footer row to center the L-turn beside row 1. */
  elbowHeightClass?: string;
  bodyClassName?: string;
  delay?: number;
}

/**
 * Editorial timeline entry whose left spine drops from the logo square and
 * terminates with a crisp L-shaped turn into the bottom footer row (e.g. tech
 * stack tags or degree coursework description) rather than chaining across items.
 */
export function TimelineEntry({
  logoSrc,
  logoAlt,
  children,
  footer,
  elbowHeightClass = "h-3",
  bodyClassName = "pb-4",
  delay = 0,
}: TimelineEntryProps) {
  const hasFooter = Boolean(footer);

  return (
    <Reveal delay={delay} className="px-5 py-6 sm:px-8 sm:py-8">
      <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 sm:grid-cols-[3rem_1fr] sm:gap-x-5">
        <div className="relative flex flex-col items-center pt-0.5">
          <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-none border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] p-1.5 sm:h-12 sm:w-12">
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={48}
              height={48}
              className="h-full w-full object-contain grayscale contrast-110"
              loading="lazy"
            />
          </div>

          {hasFooter && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 top-[2.625rem] w-px -translate-x-1/2 bg-[var(--grid-border-color)] sm:top-[3.125rem]"
            />
          )}
        </div>

        <div className={cn("min-w-0", hasFooter && bodyClassName)}>
          {children}
        </div>

        {hasFooter && (
          <>
            <div className="relative" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-1/2 top-0 w-6 -translate-x-[0.5px] border-b border-l border-[var(--grid-border-color)] sm:w-8",
                  elbowHeightClass
                )}
              />
            </div>

            <div className="min-w-0">{footer}</div>
          </>
        )}
      </div>
    </Reveal>
  );
}
