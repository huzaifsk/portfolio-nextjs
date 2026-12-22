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
  const hasGroupedRoles = Boolean(experience.roles && experience.roles.length > 0);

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
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="font-mono text-sm font-medium uppercase tracking-[0.06em] text-[var(--grid-text-primary)]">
            {experience.company}
          </h3>
          {hasGroupedRoles ? (
            <div className="mt-1 space-y-0.5 font-mono text-xs text-[var(--grid-text-secondary)]">
              {experience.roles?.map((r) => (
                <p key={r.title}>
                  <span className="text-[var(--grid-text-primary)]">{r.title}</span>
                  {" "}
                  <span className="tabular-nums">({r.period})</span>
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-1 font-mono text-xs text-[var(--grid-text-secondary)]">
              {experience.role}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-2">
          <span className="flex items-center gap-1.5 font-mono text-xs uppercase tabular-nums tracking-wider text-[var(--grid-text-secondary)]">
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
                ? `Hide details for ${experience.company}`
                : `Show details for ${experience.company}`
            }
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-none border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)] sm:min-h-[36px] sm:min-w-[36px] ${
              open
                ? "border-[var(--grid-border-strong)] bg-[var(--grid-surface-elevated)] text-[var(--grid-text-primary)]"
                : "border-[var(--grid-border-color)] bg-transparent text-[var(--grid-text-secondary)] hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
            }`}
          >
            <SeparatorHorizontal aria-hidden="true" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p className="max-w-[65ch] text-normal text-[var(--grid-text-primary)]">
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
          <p className="max-w-[65ch] border-l border-[var(--grid-border-strong)] pl-4 text-sm leading-relaxed text-[var(--grid-text-secondary)]">
            {experience.impact}
          </p>

          {hasGroupedRoles ? (
            <div className="mt-5 space-y-5">
              {experience.roles?.map((role) => (
                <div key={role.title} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--grid-border-color)] pb-1 font-mono text-xs">
                    <span className="font-medium text-[var(--grid-text-primary)]">
                      {role.title}
                    </span>
                    <span className="tabular-nums text-[var(--grid-text-secondary)]">
                      {role.period}
                    </span>
                  </div>
                  <ul className="max-w-[65ch] space-y-2">
                    {role.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-[var(--grid-text-secondary)]"
                      >
                        <span aria-hidden="true" className="select-none">
                          &bull;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="mt-5 max-w-[65ch] space-y-2">
              {experience.responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="flex gap-2.5 text-sm leading-relaxed text-[var(--grid-text-secondary)]"
                >
                  <span aria-hidden="true" className="select-none">
                    &bull;
                  </span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </TimelineEntry>
  );
}
