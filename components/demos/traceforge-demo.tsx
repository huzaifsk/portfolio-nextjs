"use client";

import { useState } from "react";
import { RotateCcw, Terminal } from "lucide-react";

interface SampleIssue {
  id: string;
  fingerprint: string;
  type: "JS_ERROR" | "API_500";
  title: string;
  redactedUrl: string;
  rawNote: string;
  count: number;
  lastSeen: string;
  stack: string[];
}

const INITIAL_BUNDLE = [
  { label: "Error capture", kb: 3.1, width: "34%" },
  { label: "Privacy redaction", kb: 1.9, width: "21%" },
  { label: "Web Vitals (LCP/INP/CLS)", kb: 2.4, width: "27%" },
  { label: "Batch transport", kb: 1.6, width: "18%" },
] as const;

function nowTime(): string {
  return new Date().toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

/**
 * Self-contained interactive simulation showing how TraceForge captures,
 * redacts, and groups repeated client errors into a single issue.
 */
export function TraceForgeDemo() {
  const [issues, setIssues] = useState<SampleIssue[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const emitIssue = (kind: "JS_ERROR" | "API_500") => {
    const fingerprint =
      kind === "JS_ERROR" ? "tf-err-order-status" : "tf-api-orders-500";
    const stamp = nowTime();

    setIssues((prev) => {
      const existing = prev.find((item) => item.fingerprint === fingerprint);
      if (existing) {
        return prev.map((item) =>
          item.fingerprint === fingerprint
            ? { ...item, count: item.count + 1, lastSeen: stamp }
            : item
        );
      }

      const next: SampleIssue =
        kind === "JS_ERROR"
          ? {
              id: fingerprint,
              fingerprint,
              type: "JS_ERROR",
              title: "TypeError: Cannot read properties of undefined (reading 'status')",
              redactedUrl: "/orders/1042?token=[REDACTED]",
              rawNote: "Stripped cookies, headers, input values & query secrets",
              count: 1,
              lastSeen: stamp,
              stack: [
                "at OrderRow (components/orders/OrderRow.tsx:48:21)",
                "at Array.map (<anonymous>)",
                "at OrdersTable (components/orders/OrdersTable.tsx:112:18)",
              ],
            }
          : {
              id: fingerprint,
              fingerprint,
              type: "API_500",
              title: "POST /api/orders failed with HTTP 500",
              redactedUrl: "/api/orders?session=[REDACTED]",
              rawNote: "Request/response bodies omitted by default",
              count: 1,
              lastSeen: stamp,
              stack: [
                "fetch -> status 500 (842ms)",
                "at submitOrder (lib/api/orders.ts:64:11)",
                "at handleSubmit (components/checkout/CheckoutForm.tsx:91:7)",
              ],
            };

      return [next, ...prev];
    });
    setSelectedId(fingerprint);
  };

  const reset = () => {
    setIssues([]);
    setSelectedId(null);
  };

  const activeIssue =
    issues.find((item) => item.id === selectedId) ?? issues[0] ?? null;
  const totalEvents = issues.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="border border-[var(--grid-border-color)] bg-[var(--grid-surface)]">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] px-4 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--grid-text-primary)]">
          <Terminal aria-hidden="true" className="size-3.5 shrink-0" />
          <span>Interactive sample &mdash; issue grouping</span>
        </div>

        <span className="font-mono text-[11px] tabular-nums text-[var(--grid-text-secondary)]">
          {totalEvents} {totalEvents === 1 ? "event" : "events"} &rarr; {issues.length}{" "}
          {issues.length === 1 ? "issue" : "issues"}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[var(--grid-border-color)] px-4 py-3">
        <button
          type="button"
          onClick={() => emitIssue("JS_ERROR")}
          className="min-h-[44px] border border-[var(--primary)] bg-[var(--primary)] px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary-foreground)] transition-opacity hover:opacity-85"
        >
          Trigger sample error
        </button>
        <button
          type="button"
          onClick={() => emitIssue("API_500")}
          className="min-h-[44px] border border-[var(--grid-border-color)] bg-transparent px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--grid-text-primary)] transition-colors hover:border-[var(--grid-border-strong)] hover:bg-[var(--grid-surface-elevated)]"
        >
          Simulate API 500
        </button>
        {issues.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 border border-[var(--grid-border-color)] px-3 font-mono text-xs uppercase tracking-[0.08em] text-[var(--grid-text-secondary)] transition-colors hover:border-[var(--grid-border-strong)] hover:text-[var(--grid-text-primary)]"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Live grouped issue list & stack trace */}
      <div className="grid grid-cols-1 gap-px bg-[var(--grid-border-color)] md:grid-cols-[1.1fr_1fr]">
        <div className="bg-[var(--grid-surface)] p-4">
          {issues.length === 0 ? (
            <p className="font-mono text-xs leading-relaxed text-[var(--grid-text-secondary)]">
              No events captured yet. Click &ldquo;Trigger sample error&rdquo; multiple
              times to see repeated failures collapse into a single issue.
            </p>
          ) : (
            <ul className="space-y-2">
              {issues.map((issue) => {
                const isActive = activeIssue?.id === issue.id;
                return (
                  <li key={issue.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(issue.id)}
                      className={`w-full border p-3 text-left transition-colors ${
                        isActive
                          ? "border-[var(--grid-border-strong)] bg-[var(--grid-surface-elevated)]"
                          : "border-[var(--grid-border-color)] hover:border-[var(--grid-border-strong)]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--grid-text-secondary)]">
                          {issue.type}
                        </span>
                        <span className="border border-[var(--grid-border-strong)] px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-[var(--grid-text-primary)]">
                          {issue.count}x
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[var(--grid-text-primary)]">
                        {issue.title}
                      </p>
                      <p className="mt-1 font-mono text-[10px] tabular-nums text-[var(--grid-text-secondary)]">
                        Last seen {issue.lastSeen} &middot; {issue.redactedUrl}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="bg-[var(--grid-surface)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--grid-text-secondary)]">
            Pipeline &amp; stack trace
          </p>
          {activeIssue ? (
            <div className="mt-2.5 space-y-2 font-mono text-[11px]">
              <p className="text-[var(--grid-text-secondary)]">
                capture &rarr; redact &rarr; group &rarr; dashboard
              </p>
              <p className="border-l border-[var(--grid-border-strong)] pl-2.5 text-[var(--grid-text-secondary)]">
                {activeIssue.rawNote}
              </p>
              <pre className="overflow-x-auto border border-[var(--grid-border-color)] bg-[var(--grid-surface-elevated)] p-2.5 leading-relaxed text-[var(--grid-text-primary)]">
                {activeIssue.stack.join("\n")}
              </pre>
            </div>
          ) : (
            <p className="mt-2 font-mono text-xs text-[var(--grid-text-secondary)]">
              Select or trigger an issue to inspect redacted context and stack frames.
            </p>
          )}
        </div>
      </div>

      {/* 9 KB brotli bundle-size breakdown */}
      <div className="border-t border-[var(--grid-border-color)] px-4 py-3">
        <div className="mb-2 flex items-baseline justify-between gap-2 font-mono text-[11px]">
          <span className="uppercase tracking-[0.1em] text-[var(--grid-text-secondary)]">
            Core bundle breakdown (approx.)
          </span>
          <span className="tabular-nums text-[var(--grid-text-primary)]">
            9.0 KB brotli &middot; 0 deps
          </span>
        </div>
        <div className="flex h-2 w-full gap-px bg-[var(--grid-surface)]">
          {INITIAL_BUNDLE.map((part, idx) => (
            <div
              key={part.label}
              title={`${part.label}: ${part.kb} KB`}
              style={{ width: part.width }}
              className={
                idx === 0
                  ? "bg-[#BBBBBB]"
                  : idx === 1
                    ? "bg-[#9E9E9E]"
                    : idx === 2
                      ? "bg-[#6E6E6E]"
                      : "bg-[#4A4A4A]"
              }
            />
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-[var(--grid-text-secondary)]">
          {INITIAL_BUNDLE.map((part) => (
            <span key={part.label} className="tabular-nums">
              {part.label} ({part.kb} KB)
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
