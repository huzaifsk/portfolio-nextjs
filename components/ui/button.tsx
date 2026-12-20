import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const buttonVariants = ({ variant = "default", size = "default" }: { variant?: "default" | "outline" | "ghost"; size?: "default" | "sm" | "lg" | "icon" }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-none font-mono font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)] disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-85",
    outline: "border border-[var(--grid-border-color)] bg-transparent text-[var(--grid-text-primary)] hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)]",
    ghost: "border border-transparent hover:bg-[var(--grid-surface-elevated)]"
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 px-3",
    lg: "h-11 px-8",
    icon: "h-10 w-10"
  };

  return cn(baseStyles, variants[variant], sizes[size]);
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  href?: string;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", href, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size }), className);
    
    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
