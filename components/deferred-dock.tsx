"use client";

import { useEffect, useState, type ComponentType } from "react";

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (id: number) => void;
};

export function DeferredDock() {
  const [DockComp, setDockComp] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    const idleWindow = window as IdleWindow;

    const loadDock = () => {
      import("@/components/dock-navigation").then((mod) => {
        if (!cancelled) {
          setDockComp(() => mod.DockNavigation);
        }
      });
    };

    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(loadDock, { timeout: 1500 });
      return () => {
        cancelled = true;
        idleWindow.cancelIdleCallback?.(idleId);
      };
    }

    const timeoutId = window.setTimeout(loadDock, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  return DockComp ? <DockComp /> : null;
}
