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
          : "flex flex-wrap items-center gap-3 border border-faint-line bg-card-white p-3"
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
                ? "h-3.5 w-3.5 border border-ink/20"
                : "h-6 w-6 border border-ink/20"
            }
            style={{ backgroundColor: hex }}
            title={labels?.[idx] ? `${labels[idx]} (${hex})` : hex}
          />
          {!compact && (
            <span className="flex flex-col leading-tight">
              {labels?.[idx] && (
                <span className="text-[11px] font-medium text-ink">{labels[idx]}</span>
              )}
              <span className="font-mono text-[11px] uppercase text-graphite">
                {hex}
              </span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
