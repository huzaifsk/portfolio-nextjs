"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const DynamicAsciiManta = dynamic(
  () => import("@/components/AsciiManta").then((mod) => mod.AsciiManta),
  { ssr: false }
);

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Lazy-loads AsciiManta via next/dynamic (ssr: false) on browser idle after
 * hydration so LCP, INP, and CLS remain unaffected on every route.
 */
export function DeferredAsciiManta() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(() => setReady(true), {
        timeout: 1500,
      });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return ready ? <DynamicAsciiManta /> : null;
}
