import { cn } from "@/lib/utils";

/**
 * Full-width decorative diagonal-striped divider placed immediately before
 * each major page section, bounded by shared 1px top and bottom borders.
 */
export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("editorial-section-divider", className)}
    />
  );
}
