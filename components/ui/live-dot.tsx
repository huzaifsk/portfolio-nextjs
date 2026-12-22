/**
 * Green square live-status indicator, used only where it marks genuine live
 * state (availability, an ongoing role, or a deployed project link).
 */
export function LiveDot() {
  return (
    <span className="relative inline-flex size-2 items-center justify-center" aria-hidden="true">
      <span className="inline-flex size-1.5 rounded-none bg-emerald-500 motion-safe:animate-pulse dark:bg-emerald-400" />
    </span>
  );
}
