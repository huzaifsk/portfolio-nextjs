import Image from "next/image";
import { GitHubIcon } from "@/components/social-icons";
import { cn } from "@/lib/utils";

export interface TechBadgeProps {
  label: string;
  icon?: string;
  lightIcon?: string;
  darkIcon?: string;
  kind?: "github";
  size?: "sm" | "md";
  className?: string;
}

function TechBadgeIcon({
  icon,
  lightIcon,
  darkIcon,
  kind,
}: Pick<TechBadgeProps, "icon" | "lightIcon" | "darkIcon" | "kind">) {
  if (kind === "github") {
    return (
      <GitHubIcon
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[var(--grid-text-primary)] opacity-75 transition-opacity duration-200 group-hover:opacity-100"
      />
    );
  }

  if (lightIcon && darkIcon) {
    return (
      <>
        <Image
          src={lightIcon}
          alt=""
          width={14}
          height={14}
          loading="lazy"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100 dark:hidden"
        />
        <Image
          src={darkIcon}
          alt=""
          width={14}
          height={14}
          loading="lazy"
          aria-hidden="true"
          className="hidden h-3.5 w-3.5 shrink-0 object-contain opacity-80 transition-opacity duration-200 group-hover:opacity-100 dark:block"
        />
      </>
    );
  }

  if (!icon) {
    return null;
  }

  return (
    <Image
      src={icon}
      alt=""
      width={14}
      height={14}
      loading="lazy"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 object-contain grayscale opacity-80 transition-opacity duration-150 group-hover:opacity-100"
    />
  );
}

/**
 * Compact rectangular monospace technology badge shared across the Stack and
 * Experience sections so both surfaces lock to identical border and surface tokens.
 */
export function TechBadge({
  label,
  icon,
  lightIcon,
  darkIcon,
  kind,
  size = "md",
  className,
}: TechBadgeProps) {
  const hasIcon = Boolean(kind || icon || (lightIcon && darkIcon));

  return (
    <span
      className={cn(
        "group inline-flex items-center rounded-none border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] font-mono transition-colors duration-150 hover:border-[var(--grid-border-strong)]",
        size === "md" &&
          "h-7 gap-2 px-2.5 text-xs text-[var(--grid-text-primary)]",
        size === "sm" &&
          "h-6 gap-1.5 px-2 text-[11px] text-[var(--grid-text-secondary)] hover:text-[var(--grid-text-primary)]",
        className
      )}
    >
      {hasIcon && (
        <TechBadgeIcon
          icon={icon}
          lightIcon={lightIcon}
          darkIcon={darkIcon}
          kind={kind}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
