import type { ReactNode } from "react";

/**
 * Editorial section header bar bounded by a single 1px bottom rule so every
 * section opens with a crisp structural divider matching the grid rails.
 */
export function SectionHeading({
  children,
  index,
  action,
}: {
  children: ReactNode;
  index?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-3.5 sm:px-8">
      <h2 className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--grid-text-primary)]">
        {index && (
          <span className="tabular-nums text-[var(--grid-text-secondary)]">
            {index}
          </span>
        )}
        <span>{children}</span>
      </h2>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
