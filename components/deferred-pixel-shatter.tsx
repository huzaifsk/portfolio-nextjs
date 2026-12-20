"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { PixelShatterProps } from "@/components/PixelShatter";

const DynamicPixelShatter = dynamic(
  () => import("@/components/PixelShatter").then((mod) => mod.PixelShatter),
  { ssr: false }
);

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Lazy-loads PixelShatter via next/dynamic (ssr: false) on browser idle after
 * hydration so it adds zero cost to LCP, INP, or CLS on any route.
 */
export function DeferredPixelShatter(props: PixelShatterProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(() => setReady(true));
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return ready ? <DynamicPixelShatter {...props} /> : null;
}
