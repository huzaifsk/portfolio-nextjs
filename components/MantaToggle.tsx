"use client";

import { useEffect } from "react";
import { Waves } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  hydrateMantaStore,
  setMantaEnabled,
  useMantaState,
} from "@/lib/mantaStore";

/**
 * Floating-dock toggle matching existing dock icon sizing, hover, focus ring,
 * and tooltip conventions. Persists under `localStorage["portfolio-manta"]`.
 */
export function MantaToggle() {
  const { enabled } = useMantaState();

  useEffect(() => {
    hydrateMantaStore();
  }, []);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => setMantaEnabled(!enabled)}
          aria-pressed={enabled}
          aria-label="Toggle ASCII manta"
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "size-12 sm:size-12 rounded-none",
            !enabled && "opacity-50"
          )}
        >
          <Waves aria-hidden="true" className="size-[1.125rem] sm:size-4" />
        </button>
      </TooltipTrigger>
      <TooltipContent className="rounded-none border border-[#9E9E9E] bg-[#000000] font-mono text-[11px] uppercase tracking-wider text-[#BBBBBB] shadow-none">
        <p>{enabled ? "Manta on" : "Manta off"}</p>
      </TooltipContent>
    </Tooltip>
  );
}
