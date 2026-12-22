"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Package } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LiveDot } from "@/components/ui/live-dot";
import { GitHubIcon } from "@/components/social-icons";
import { TraceForgeDemo } from "@/components/demos/traceforge-demo";
import { DextorPlayground } from "@/components/demos/dextor-playground";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasInteractiveDemo =
    project.title === "TraceForge" || project.title === "Dextor Components";
  const [view, setView] = useState<"demo" | "preview">(
    hasInteractiveDemo ? "demo" : "preview"
  );
  const projectHref = project.link ?? project.github;

  return (
    <Reveal delay={index * 0.06} className="px-5 py-8 sm:px-8 sm:py-12">
      <article className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--grid-border-color)] pb-4">
          <div className="space-y-1">
            <h3 className="flex items-center gap-2.5 font-mono text-base font-medium uppercase tracking-[0.06em] text-[var(--grid-text-primary)] sm:text-lg">
              <span className="text-xs tabular-nums text-[var(--grid-text-secondary)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{project.title}</span>
              {project.link && <LiveDot />}
            </h3>
            {project.adoptionLabel && (
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--grid-text-secondary)]">
                {project.adoptionLabel}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            {hasInteractiveDemo && (
              <div
                className="flex border border-[var(--grid-border-color)]"
                role="tablist"
                aria-label={`${project.title} view`}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "demo"}
                  onClick={() => setView("demo")}
                  className={`min-h-[40px] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    view === "demo"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--grid-text-secondary)] hover:text-[var(--grid-text-primary)]"
                  }`}
                >
                  Interactive demo
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={view === "preview"}
                  onClick={() => setView("preview")}
                  className={`min-h-[40px] border-l border-[var(--grid-border-color)] px-3 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    view === "preview"
                      ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                      : "text-[var(--grid-text-secondary)] hover:text-[var(--grid-text-primary)]"
                  }`}
                >
                  Screenshot
                </button>
              </div>
            )}

            <span className="shrink-0 font-mono text-xs uppercase tabular-nums tracking-wider text-[var(--grid-text-secondary)]">
              {project.year}
            </span>
          </div>
        </div>

        {/* Interactive demo by default, screenshot on tab switch (lazy-loaded) */}
        {view === "demo" && project.title === "TraceForge" ? (
          <TraceForgeDemo />
        ) : view === "demo" && project.title === "Dextor Components" ? (
          <DextorPlayground />
        ) : (
          <div className="overflow-hidden border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)]">
            {projectHref ? (
              <Link
                href={projectHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="group block aspect-[16/10]"
              >
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} preview`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale opacity-90 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                )}
              </Link>
            ) : (
              <div className="flex aspect-[16/10] items-center justify-center font-mono text-sm text-[var(--grid-text-secondary)]">
                Preview coming soon
              </div>
            )}
          </div>
        )}

        {/* Asymmetric editorial narrative & highlights */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-4">
            <p className="text-base font-medium leading-relaxed text-[var(--grid-text-primary)]">
              {project.summary}
            </p>
            <p className="text-normal text-[var(--grid-text-secondary)]">
              {project.description}
            </p>
            <p className="border-l border-[var(--grid-border-strong)] pl-4 text-sm leading-relaxed text-[var(--grid-text-secondary)]">
              {project.impact}
            </p>
            {project.repoNote && (
              <p className="font-mono text-[11px] text-[var(--grid-text-secondary)]">
                {project.repoNote}
              </p>
            )}
          </div>

          <div className="space-y-3 border-t border-[var(--grid-border-color)] pt-4 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
              Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-2.5 text-sm leading-relaxed text-[var(--grid-text-secondary)]"
                >
                  <span aria-hidden="true" className="select-none">
                    &bull;
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tags & >=44px touch-friendly actions */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-[var(--grid-border-color)] pt-4">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-[var(--grid-border-color)] px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--grid-text-secondary)]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-stretch gap-2 sm:ml-auto">
            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--primary)] bg-[var(--primary)] px-3.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--primary-foreground)] transition-opacity hover:opacity-85"
              >
                Live site
                <span className="sr-only"> for {project.title}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-150 group-hover/link:-translate-y-px group-hover/link:translate-x-px motion-reduce:transition-none"
                />
              </Link>
            )}
            {project.article && (
              <Link
                href={project.article}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--grid-border-color)] px-3.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--grid-text-primary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)]"
              >
                <BookOpen aria-hidden="true" className="size-3.5 shrink-0" />
                SDK article
              </Link>
            )}
            {project.npm && (
              <Link
                href={project.npm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--grid-border-color)] px-3.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--grid-text-primary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)]"
              >
                <Package aria-hidden="true" className="size-3.5 shrink-0" />
                npm package
              </Link>
            )}
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--grid-border-color)] px-3.5 font-mono text-xs uppercase tracking-[0.06em] text-[var(--grid-text-secondary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
              >
                <GitHubIcon aria-hidden="true" className="size-3.5 shrink-0" />
                Source
                <span className="sr-only"> code for {project.title}</span>
              </Link>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsGrid() {
  return (
    <section id="projects" className="editorial-screen-rule">
      <SectionHeading index="02">Featured projects</SectionHeading>
      <div className="divide-y divide-[var(--grid-border-color)]">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
