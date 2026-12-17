import type { ReactNode } from "react";

/**
 * Editorial section header bar bounded by a single 1px bottom rule so every
 * section opens with a crisp structural divider matching the grid rails.
 */
export function SectionHeading({
  children,
  action,
}: {
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3.5 sm:px-8">
      <h2 className="text-base font-semibold tracking-tight text-[var(--grid-text-primary)]">
        {children}
      </h2>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
