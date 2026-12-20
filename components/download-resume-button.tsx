"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DownloadResumeButton() {
  return (
    <TooltipProvider>
      <div className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50">
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href="/Huzaif_Shaikh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Huzaif_Shaikh_Resume.pdf"
              aria-label="Download Huzaif Shaikh Resume (PDF)"
              className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-none border border-[var(--grid-border-strong)] bg-[var(--grid-surface)] text-[var(--grid-text-primary)] hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] transition-colors duration-150"
            >
              <Download className="size-4 sm:size-5" />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="left">
            <p>Download Resume</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}