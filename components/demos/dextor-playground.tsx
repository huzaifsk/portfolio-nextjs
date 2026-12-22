"use client";

import { useState } from "react";
import { Check, Copy, Layers } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ComponentTab = "dialog" | "input" | "button";

/**
 * Self-contained interactive playground mirroring Dextor Components' API:
 * accessible Radix Dialog focus/Escape handling, controlled form input,
 * local token theme switch, live prop editing, and copyable JSX snippet.
 */
export function DextorPlayground() {
  const [tab, setTab] = useState<ComponentTab>("dialog");
  const [label, setLabel] = useState("Launch dialog");
  const [variant, setVariant] = useState<"solid" | "outline">("solid");
  const [disabled, setDisabled] = useState(false);
  const [localLight, setLocalLight] = useState(false);
  const [inputValue, setInputValue] = useState("huzaif@example.com");
  const [copied, setCopied] = useState(false);

  const snippet =
    tab === "dialog"
      ? `<Dialog>
  <DialogTrigger asChild>
    <Button variant="${variant}"${disabled ? " disabled" : ""}>${label}</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogTitle>Accessible modal</DialogTitle>
    <DialogDescription>Focus trapped; press Escape to close.</DialogDescription>
  </DialogContent>
</Dialog>`
      : tab === "input"
        ? `<Input
  label="${label}"
  value="${inputValue}"${disabled ? "\n  disabled" : ""}
  placeholder="you@domain.com"
/>`
        : `<Button variant="${variant}"${disabled ? " disabled" : ""}>
  ${label}
</Button>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const previewSurface = localLight
    ? "bg-[#FFFFFF] text-[#141414] border-[#9E9E9E]"
    : "bg-[#000000] text-[#BBBBBB] border-[var(--grid-border-color)]";

  const previewButtonClass =
    variant === "solid"
      ? localLight
        ? "border border-[#141414] bg-[#141414] text-[#FFFFFF]"
        : "border border-[#BBBBBB] bg-[#BBBBBB] text-[#000000]"
      : localLight
        ? "border border-[#141414] bg-transparent text-[#141414]"
        : "border border-[#9E9E9E] bg-transparent text-[#BBBBBB]";

  return (
    <div className="border border-[var(--grid-border-color)] bg-[var(--grid-surface)]">
      {/* Header & component selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-primary)]">
          <Layers aria-hidden="true" className="size-3.5 shrink-0" />
          <span>Interactive playground</span>
        </div>

        <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Component preview">
          {(["dialog", "input", "button"] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => {
                setTab(item);
                setLabel(
                  item === "dialog"
                    ? "Launch dialog"
                    : item === "input"
                      ? "Work email"
                      : "Save changes"
                );
              }}
              className={`min-h-[36px] border px-2.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                tab === item
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border-[var(--grid-border-color)] text-[var(--grid-text-secondary)] hover:border-[var(--grid-border-strong)] hover:text-[var(--grid-text-primary)]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Live preview + props editor */}
      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] md:grid-cols-[1.2fr_1fr]">
        <div
          className={`flex min-h-[168px] flex-col items-center justify-center gap-3 p-6 ${previewSurface}`}
        >
          {tab === "dialog" && (
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  disabled={disabled}
                  className={`min-h-[44px] px-5 font-mono text-xs uppercase tracking-[0.08em] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E9E9E] focus-visible:ring-offset-2 ${previewButtonClass}`}
                >
                  {label || "Launch dialog"}
                </button>
              </DialogTrigger>
              <DialogContent className="rounded-none border border-[var(--grid-border-strong)] bg-[var(--grid-surface)] p-6">
                <DialogHeader>
                  <DialogTitle className="font-mono text-sm uppercase tracking-[0.1em] text-[var(--grid-text-primary)]">
                    Keyboard-accessible dialog
                  </DialogTitle>
                  <DialogDescription className="pt-1 text-sm text-[var(--grid-text-secondary)]">
                    Focus is trapped inside this modal. Press Tab to cycle controls
                    and Escape to close and return focus to the trigger.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          )}

          {tab === "input" && (
            <label className="w-full max-w-xs space-y-1.5 font-mono text-xs">
              <span className="block uppercase tracking-wider opacity-80">
                {label || "Label"}
              </span>
              <input
                type="email"
                value={inputValue}
                disabled={disabled}
                onChange={(e) => setInputValue(e.target.value)}
                className={`min-h-[44px] w-full border px-3 text-sm outline-none focus-visible:ring-1 focus-visible:ring-[#9E9E9E] disabled:opacity-40 ${
                  localLight
                    ? "border-[#525252] bg-[#FFFFFF] text-[#141414]"
                    : "border-[var(--grid-border-strong)] bg-[#000000] text-[#BBBBBB]"
                }`}
              />
            </label>
          )}

          {tab === "button" && (
            <button
              type="button"
              disabled={disabled}
              className={`min-h-[44px] px-5 font-mono text-xs uppercase tracking-[0.08em] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9E9E9E] focus-visible:ring-offset-2 ${previewButtonClass}`}
            >
              {label || "Save changes"}
            </button>
          )}

          <p className="font-mono text-[10px] uppercase tracking-wider opacity-70">
            Tab to test focus &middot; Theme: {localLight ? "Light" : "Dark"}
          </p>
        </div>

        <div className="space-y-3 bg-[var(--grid-surface)] p-4 font-mono text-xs">
          <label className="block space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-[var(--grid-text-secondary)]">
              Label prop
            </span>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="min-h-[40px] w-full border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-2.5 text-xs text-[var(--grid-text-primary)] outline-none focus:border-[var(--grid-border-strong)]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {tab !== "input" && (
              <button
                type="button"
                onClick={() =>
                  setVariant((v) => (v === "solid" ? "outline" : "solid"))
                }
                className="min-h-[40px] border border-[var(--grid-border-color)] px-2.5 text-[11px] uppercase tracking-wider text-[var(--grid-text-primary)] hover:border-[var(--grid-border-strong)]"
              >
                Variant: {variant}
              </button>
            )}

            <button
              type="button"
              aria-pressed={disabled}
              onClick={() => setDisabled((d) => !d)}
              className="min-h-[40px] border border-[var(--grid-border-color)] px-2.5 text-[11px] uppercase tracking-wider text-[var(--grid-text-primary)] hover:border-[var(--grid-border-strong)]"
            >
              Disabled: {disabled ? "true" : "false"}
            </button>

            <button
              type="button"
              aria-pressed={localLight}
              onClick={() => setLocalLight((l) => !l)}
              className="min-h-[40px] border border-[var(--grid-border-color)] px-2.5 text-[11px] uppercase tracking-wider text-[var(--grid-text-primary)] hover:border-[var(--grid-border-strong)]"
            >
              Token: {localLight ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </div>

      {/* Copyable JSX */}
      <div className="border-t border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
            JSX Output
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--grid-border-color)] bg-[var(--grid-surface)] px-2.5 font-mono text-[10px] uppercase tracking-wider text-[var(--grid-text-primary)] hover:border-[var(--grid-border-strong)]"
          >
            {copied ? (
              <>
                <Check aria-hidden="true" className="size-3" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy aria-hidden="true" className="size-3" />
                <span>Copy code</span>
              </>
            )}
          </button>
        </div>
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-[var(--grid-text-primary)]">
          {snippet}
        </pre>
      </div>
    </div>
  );
}
