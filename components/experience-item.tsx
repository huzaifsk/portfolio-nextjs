"use client";

import { useId, useState } from "react";
import { SeparatorHorizontal } from "lucide-react";
import type { Experience } from "@/data/experience";
import { LiveDot } from "@/components/ui/live-dot";
import { TechBadge } from "@/components/ui/tech-badge";
import { TimelineEntry } from "@/components/ui/timeline-entry";

type ExperienceItemProps = {
  experience: Experience;
  logoSrc: string;
  index: number;
  /** The current role starts open so the page never opens as a row of closed boxes. */
  defaultOpen?: boolean;
};

export function ExperienceItem({
  experience,
  logoSrc,
  index,
  defaultOpen = false,
}: ExperienceItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <TimelineEntry
      logoSrc={logoSrc}
      logoAlt={`${experience.company} logo`}
      delay={index * 0.06}
      elbowHeightClass="h-3"
      footer={
        <ul className="flex flex-wrap gap-1.5">
          {experience.technologies.map((tech) => (
            <li key={tech} className="inline-flex">
              <TechBadge label={tech} size="sm" />
            </li>
          ))}
        </ul>
      }
    >
      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium uppercase tracking-[0.06em] text-[var(--grid-text-primary)]">
            {experience.company}
          </h3>
          <p className="mt-1 text-xs text-[var(--grid-text-secondary)]">
            {experience.role}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1.5">
          <span className="flex items-center gap-1.5 text-xs uppercase tabular-nums tracking-wider text-[var(--grid-text-secondary)]">
            {experience.period}
            {experience.endDate === null && <LiveDot />}
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={
              open
                ? `Hide details for ${experience.role} at ${experience.company}`
                : `Show details for ${experience.role} at ${experience.company}`
            }
            className={`inline-flex size-7 items-center justify-center rounded-none border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)] ${
              open
                ? "border-[var(--grid-border-strong)] bg-[var(--grid-surface-elevated)] text-[var(--grid-text-primary)]"
                : "border-[var(--grid-border-color)] bg-transparent text-[var(--grid-text-secondary)] hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
            }`}
          >
            <SeparatorHorizontal aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="max-w-[65ch] text-sm font-normal leading-relaxed text-[var(--grid-text-primary)]">
        {experience.summary}
      </p>

      <div
        id={panelId}
        role="region"
        aria-label={`${experience.company} role details`}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[65ch] border-l border-[var(--grid-border-color)] pl-4 text-sm leading-relaxed text-[var(--grid-text-secondary)]">
            {experience.impact}
          </p>

          <ul className="mt-5 max-w-[65ch] space-y-2">
            {experience.responsibilities.map((responsibility) => (
              <li
                key={responsibility}
                className="flex gap-2 text-sm leading-relaxed text-[var(--grid-text-secondary)]"
              >
                <span aria-hidden="true" className="select-none">
                  &bull;
                </span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TimelineEntry>
  );
}
