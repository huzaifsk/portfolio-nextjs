"use client";

import { useState } from "react";
import { Calendar, ExternalLink } from "lucide-react";
import { useTheme } from "next-themes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { useHydrated } from "@/components/use-hydrated";
import { personalData } from "@/data/personal";
import { cn } from "@/lib/utils";

export function CalBookingModal() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const hydrated = useHydrated();
  const { resolvedTheme } = useTheme();

  const embedTheme = hydrated && resolvedTheme === "light" ? "light" : "dark";
  const calEmbedUrl = `${personalData.social.cal}?embed=true&theme=${embedTheme}&layout=month_view`;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setLoaded(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "min-h-[44px] inline-flex items-center gap-2 px-4 text-xs uppercase tracking-[0.08em]"
          )}
        >
          <Calendar aria-hidden="true" className="h-4 w-4" />
          Schedule a call
        </button>
      </DialogTrigger>

      <DialogContent className="w-[calc(100%-1.5rem)] max-w-4xl sm:max-w-4xl gap-0 overflow-hidden border-[var(--grid-border-color)] bg-[var(--grid-surface)] p-0">
        <DialogHeader className="flex flex-row items-center justify-between gap-4 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-5 py-4 pr-12 text-left">
          <div className="space-y-0.5">
            <DialogTitle className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--grid-text-primary)]">
              Schedule a call
            </DialogTitle>
            <DialogDescription className="text-xs text-[var(--grid-text-secondary)]">
              Pick a time that works for you on Cal.com.
            </DialogDescription>
          </div>

          <a
            href={personalData.social.cal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 border border-[var(--grid-border-color)] px-2.5 py-1 text-xs font-medium text-[var(--grid-text-secondary)] transition-colors hover:bg-[var(--grid-surface)] hover:text-[var(--grid-text-primary)]"
          >
            Open in Cal.com
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </DialogHeader>

        <div className="relative h-[75vh] max-h-[680px] min-h-[480px] w-full bg-[var(--grid-surface)]">
          {!loaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="h-5 w-5 rounded-none animate-spin border border-[var(--grid-border-color)] border-t-[var(--grid-text-primary)]" />
              <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-secondary)]">
                Loading booking calendar...
              </p>
            </div>
          )}

          {open && (
            <iframe
              src={calEmbedUrl}
              title={`Schedule a call with ${personalData.name}`}
              className="h-full w-full border-0"
              loading="eager"
              onLoad={() => setLoaded(true)}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
