/**
 * Square monochrome live-status indicator, used only where it marks genuine
 * live state (an ongoing role or a deployed project link).
 *
 * Strictly flat, square (0px radius), and neutral to match the monochrome
 * editorial design brief.
 */
export function LiveDot() {
  return (
    <span className="relative inline-flex size-2 items-center justify-center" aria-hidden="true">
      <span className="inline-flex size-1.5 rounded-none bg-[var(--grid-text-primary)] motion-safe:animate-pulse" />
    </span>
  );
}
