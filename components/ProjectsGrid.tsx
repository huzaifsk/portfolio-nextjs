import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { LiveDot } from "@/components/ui/live-dot";
import { GitHubIcon } from "@/components/social-icons";

export function ProjectsGrid() {
  return (
    <section id="projects" className="editorial-screen-rule">
      <SectionHeading index="05">Selected work</SectionHeading>

      <div className="divide-y divide-[var(--grid-border-color)]">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 0.06}
            className="group px-5 py-8 sm:px-8 sm:py-10"
          >
            <article className="space-y-6">
              {(() => {
                const projectHref = project.link ?? project.github;
                const preview = (
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--grid-surface-elevated)]">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} preview`}
                        width={1200}
                        height={750}
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="h-full w-full object-cover object-top grayscale opacity-90 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-[var(--grid-text-secondary)]">
                        Preview coming soon
                      </div>
                    )}
                  </div>
                );

                return projectHref ? (
                  <Link
                    href={projectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="block overflow-hidden border border-[var(--grid-border-color)]"
                  >
                    {preview}
                  </Link>
                ) : (
                  <div className="block overflow-hidden border border-[var(--grid-border-color)]">
                    {preview}
                  </div>
                );
              })()}

              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--grid-border-color)] pb-4">
                <h3 className="flex items-center gap-2.5 text-base font-medium uppercase tracking-[0.06em] text-[var(--grid-text-primary)]">
                  <span className="text-xs tabular-nums text-[var(--grid-text-secondary)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{project.title}</span>
                  {project.link && <LiveDot />}
                </h3>
                <span className="shrink-0 text-xs uppercase tabular-nums tracking-wider text-[var(--grid-text-secondary)]">
                  {project.year}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
                <div className="space-y-4">
                  <p className="text-sm font-medium leading-relaxed text-[var(--grid-text-primary)]">
                    {project.summary}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--grid-text-secondary)] sm:text-sm">
                    {project.description}
                  </p>
                  <p className="border-l border-[var(--grid-border-strong)] pl-4 text-xs leading-relaxed text-[var(--grid-text-secondary)]">
                    {project.impact}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[var(--grid-border-color)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <h4 className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
                    Highlights
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-sm leading-relaxed text-[var(--grid-text-secondary)]"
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

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--grid-border-color)] pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-none border border-[var(--grid-border-color)] px-2 py-0.5 text-[11px] uppercase tracking-wider text-[var(--grid-text-secondary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="ml-auto flex items-stretch divide-x divide-[var(--grid-border-color)] border border-[var(--grid-border-color)]">
                  {project.link && (
                    <Link
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[var(--grid-text-primary)] transition-colors hover:bg-[var(--grid-surface-elevated)]"
                    >
                      Live site<span className="sr-only"> for {project.title}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-200 ease-out group-hover/link:-translate-y-px group-hover/link:translate-x-px motion-reduce:transition-none"
                      />
                    </Link>
                  )}
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface-elevated)] hover:text-[var(--grid-text-primary)]"
                    >
                      <GitHubIcon aria-hidden="true" className="size-3.5 shrink-0" />
                      Source<span className="sr-only"> code for {project.title}</span>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
