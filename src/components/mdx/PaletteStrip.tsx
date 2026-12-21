import React from "react";

interface PaletteStripProps {
  colors: string[];
  labels?: string[];
  compact?: boolean;
}

export function PaletteStrip({ colors, labels, compact = false }: PaletteStripProps) {
  return (
    <div
      className={
        compact
          ? "flex items-center gap-1.5"
          : "flex flex-wrap items-center gap-3 rounded-xl border border-border-paper bg-card p-3"
      }
      aria-label="Color palette swatches"
    >
      {colors.map((hex, idx) => (
        <div
          key={`${hex}-${idx}`}
          className={compact ? "inline-flex items-center" : "flex items-center gap-2"}
        >
          <span
            className={
              compact
                ? "h-3.5 w-3.5 rounded-full border border-ink/15 shadow-xs"
                : "h-7 w-7 rounded-full border border-ink/15 shadow-xs"
            }
            style={{ backgroundColor: hex }}
            title={labels?.[idx] ? `${labels[idx]} (${hex})` : hex}
          />
          {!compact && (
            <span className="flex flex-col leading-tight">
              {labels?.[idx] && (
                <span className="text-[11px] font-medium text-ink">{labels[idx]}</span>
              )}
              <span className="font-mono text-[11px] uppercase text-ink-muted">
                {hex}
              </span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
