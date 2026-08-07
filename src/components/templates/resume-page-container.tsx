"use client";

import React, { useEffect, useState, useRef } from "react";
import { Scissors, FileText, CheckCircle2, AlertTriangle } from "lucide-react";

interface ResumePageContainerProps {
  children: React.ReactNode;
  onPageCountChange?: (pages: number) => void;
  showBreakIndicators?: boolean;
}

// Standard A4 height in pixels at 96 DPI: 297mm * (96 / 25.4) = 1122.5px
const A4_HEIGHT_PX = 1122.5;

export function ResumePageContainer({
  children,
  onPageCountChange,
  showBreakIndicators = true,
}: ResumePageContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);
  const [breakOffsets, setBreakOffsets] = useState<number[]>([]);

  useEffect(() => {
    const updateDimensions = () => {
      const el = containerRef.current?.querySelector("#resume-content");
      if (!el) return;

      const height = el.getBoundingClientRect().height;

      const calculatedPages = Math.max(1, Math.ceil(height / A4_HEIGHT_PX));
      setPageCount(calculatedPages);
      if (onPageCountChange) {
        onPageCountChange(calculatedPages);
      }

      // Calculate where page break indicators should be shown (in px from top of container)
      const offsets: number[] = [];
      for (let i = 1; i < calculatedPages; i++) {
        offsets.push(i * A4_HEIGHT_PX);
      }
      setBreakOffsets(offsets);
    };

    updateDimensions();

    const el = containerRef.current?.querySelector("#resume-content");
    if (!el) return;

    const observer = new ResizeObserver(() => {
      updateDimensions();
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [onPageCountChange, children]);

  return (
    <div className="relative flex flex-col items-center w-full">
      {/* Top Page Count Status Indicator */}
      <div className="mb-3 flex items-center justify-between w-full max-w-[210mm] px-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1.5 bg-background/80 backdrop-blur px-2.5 py-1 rounded-full border border-border/60 shadow-xs">
            <FileText className="w-3.5 h-3.5 text-primary" />
            Paper Size: <strong className="text-foreground">A4 Printable (210 × 297 mm)</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {pageCount === 1 ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="w-3.5 h-3.5" />
              1 Page (Fits Single Page)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              <AlertTriangle className="w-3.5 h-3.5" />
              {pageCount} Pages (Printable Segregated)
            </span>
          )}
        </div>
      </div>

      {/* Main Resume Paper Canvas with Visual Break Guides */}
      <div ref={containerRef} className="relative w-full max-w-[210mm]">
        {children}

        {/* Visual Page Break Lines rendered over the resume container */}
        {showBreakIndicators &&
          breakOffsets.map((offset, idx) => (
            <div
              key={idx}
              className="page-break-indicator pointer-events-none"
              style={{
                position: "absolute",
                top: `${offset}px`,
                left: 0,
                right: 0,
                zIndex: 30,
                margin: 0,
              }}
            >
              <div className="page-break-badge">
                <Scissors className="w-3 h-3 text-primary animate-pulse" />
                <span>Page {idx + 1} End / Page {idx + 2} Start (Print Cut Line)</span>
              </div>
            </div>
          ))}
      </div>

      {/* Bottom Footer Page Summary */}
      {pageCount > 1 && (
        <div className="mt-4 text-center text-xs text-muted-foreground bg-muted/40 px-3 py-1.5 rounded-full border border-border/40">
          📄 Resume spans <strong>{pageCount} pages</strong>. Entries stay grouped cleanly across page breaks during PDF export.
        </div>
      )}
    </div>
  );
}
