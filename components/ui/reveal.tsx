"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  onView?: boolean;
};

/**
 * Zero-dependency reveal wrapper using IntersectionObserver + GPU transform/opacity
 * CSS transitions instead of importing framer-motion on initial route bundles.
 * Starts fully visible on SSR and under `prefers-reduced-motion: reduce`.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 12,
  onView = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (onView && rect.top <= window.innerHeight * 0.98) {
      return;
    }

    if (!onView) {
      return;
    }

    // Only animate elements that start below the initial fold.
    const frameId = window.requestAnimationFrame(() => setVisible(false));
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -24px 0px", threshold: 0.01 }
    );

    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [onView]);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
        className
      )}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
        transitionDelay: delay > 0 ? `${Math.round(delay * 1000)}ms` : undefined,
      }}
    >
      {children}
    </div>
  );
}
