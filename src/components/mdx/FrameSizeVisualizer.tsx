"use client";

import { useState } from "react";
import { Frame, Info, Ruler } from "lucide-react";

interface FrameSize {
  id: string;
  imperial: string;
  metric: string;
  widthIn: number;
  heightIn: number;
  bestFor: string;
}

const FRAME_SIZES: FrameSize[] = [
  {
    id: "8x12",
    imperial: "8 × 12 in",
    metric: "20 × 30 cm",
    widthIn: 8,
    heightIn: 12,
    bestFor: "Desks, bookshelves & compact gallery groupings",
  },
  {
    id: "12x18",
    imperial: "12 × 18 in",
    metric: "30 × 45 cm",
    widthIn: 12,
    heightIn: 18,
    bestFor: "Hallways, bedside pairs & studio alcoves",
  },
  {
    id: "16x24",
    imperial: "16 × 24 in",
    metric: "40 × 60 cm",
    widthIn: 16,
    heightIn: 24,
    bestFor: "Diptychs over sideboards & medium dining walls",
  },
  {
    id: "20x30",
    imperial: "20 × 30 in",
    metric: "50 × 75 cm",
    widthIn: 20,
    heightIn: 30,
    bestFor: "Reading nooks, entry consoles & tall stairwells",
  },
  {
    id: "24x36",
    imperial: "24 × 36 in",
    metric: "60 × 90 cm",
    widthIn: 24,
    heightIn: 36,
    bestFor: "Statement living room focal points above a sofa",
  },
];

const MAT_OPTIONS = [
  { id: "none", label: "No Mat", borderIn: 0 },
  { id: "2in", label: '2" Cotton Mat', borderIn: 2 },
  { id: "3in", label: '3" Museum Mat', borderIn: 3 },
];

const FRAME_FINISHES = [
  { id: "oak", label: "Natural Oak", color: "#B89262", inner: "#8E6A41" },
  { id: "walnut", label: "Warm Walnut", color: "#5C3D28", inner: "#3D2719" },
  { id: "black", label: "Matte Black", color: "#262220", inner: "#141110" },
];

interface FrameSizeVisualizerProps {
  defaultSize?: string;
  showMatOption?: boolean;
  paletteHex?: string[];
  caption?: string;
}

export function FrameSizeVisualizer({
  defaultSize = "16x24",
  showMatOption = true,
  paletteHex = ["#C68B3C", "#A44A3F", "#E8DCC8", "#2C221E"],
  caption = "Interactive 2:3 proportion preview scaled against a 72-inch (183 cm) sofa reference line.",
}: FrameSizeVisualizerProps) {
  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize);
  const [matId, setMatId] = useState(showMatOption ? "2in" : "none");
  const [finishId, setFinishId] = useState("oak");

  const size =
    FRAME_SIZES.find((item) => item.id === selectedSizeId) ?? FRAME_SIZES[2];
  const mat = MAT_OPTIONS.find((item) => item.id === matId) ?? MAT_OPTIONS[0];
  const finish =
    FRAME_FINISHES.find((item) => item.id === finishId) ?? FRAME_FINISHES[0];

  const outerWidthIn = size.widthIn + mat.borderIn * 2 + 1.5;
  const outerHeightIn = size.heightIn + mat.borderIn * 2 + 1.5;
  const outerWidthCm = Math.round(outerWidthIn * 2.54);
  const outerHeightCm = Math.round(outerHeightIn * 2.54);

  // Scale relative to a 72-inch wide reference wall width (100% -> 72 in)
  const scaleWidthPct = Math.min(48, (outerWidthIn / 72) * 100);
  const artWidthPx = size.widthIn * 3.6;
  const matPaddingPx = mat.borderIn * 3.6;

  return (
    <section
      className="paper-card not-prose my-8 overflow-hidden rounded-2xl p-5 sm:p-6"
      aria-label="Interactive 2:3 Frame Size Visualizer"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-paper pb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-ochre-dark">
            <Frame className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive 2:3 Visualizer
          </p>
          <h4 className="mt-1 font-serif text-xl font-semibold text-ink">
            Vertical Print Scale &amp; Mat Planner
          </h4>
        </div>
        <div className="rounded-xl border border-border-paper bg-paper px-3.5 py-2 text-right">
          <p className="font-mono text-xs font-semibold text-ink">
            Outer: {outerWidthIn.toFixed(1)} × {outerHeightIn.toFixed(1)} in
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            Metric: {outerWidthCm} × {outerHeightCm} cm
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Print Size (Exact 2:3 Ratio)
          </p>
          <div className="flex flex-wrap gap-2">
            {FRAME_SIZES.map((item) => {
              const active = item.id === size.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedSizeId(item.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-border-paper bg-paper text-ink hover:border-ochre"
                  }`}
                >
                  {item.imperial}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Frame Finish
          </p>
          <div className="flex flex-wrap gap-2">
            {FRAME_FINISHES.map((opt) => {
              const active = opt.id === finish.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFinishId(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? "border-ink bg-subtle text-ink"
                      : "border-border-paper bg-paper text-ink-muted hover:border-ochre"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-ink/20"
                    style={{ backgroundColor: opt.color }}
                  />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showMatOption && (
        <div className="mt-4">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Archival Cotton Mat Border
          </p>
          <div className="flex flex-wrap gap-2">
            {MAT_OPTIONS.map((opt) => {
              const active = opt.id === mat.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMatId(opt.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "border-terracotta bg-terracotta text-paper"
                      : "border-border-paper bg-paper text-ink hover:border-terracotta/60"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Visual Wall Preview */}
      <div className="mt-6 flex flex-col items-center justify-end rounded-xl border border-border-paper bg-[#EDE4D7] px-6 pb-5 pt-9">
        <div
          className="transition-all duration-300"
          style={{
            padding: "8px",
            backgroundColor: finish.color,
            boxShadow: `inset 0 0 0 2px ${finish.inner}, 0 18px 28px -14px rgba(44,34,30,0.45)`,
          }}
        >
          <div
            className="transition-all duration-300"
            style={{
              backgroundColor: "#FAF7F2",
              padding: `${Math.max(0, matPaddingPx)}px`,
            }}
          >
            <div
              className="relative overflow-hidden transition-all duration-300"
              style={{
                width: `${Math.max(58, artWidthPx)}px`,
                aspectRatio: "2 / 3",
                background: `linear-gradient(155deg, ${paletteHex[2] || "#E8DCC8"} 0%, ${paletteHex[0] || "#C68B3C"} 55%, ${paletteHex[1] || "#A44A3F"} 100%)`,
              }}
            >
              <div
                className="absolute inset-x-3 bottom-3 top-3 rounded-t-full opacity-45"
                style={{ backgroundColor: paletteHex[3] || "#2C221E" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="rounded-sm bg-[#FBF8F3]/85 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-ink">
                  2:3
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reference Sofa / Console Scale Bar */}
        <div className="mt-7 w-full max-w-md">
          <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-ink-muted">
            <span className="inline-flex items-center gap-1">
              <Ruler className="h-3 w-3" aria-hidden="true" />
              Wall Scale Reference
            </span>
            <span>72 in / 183 cm Sofa Width</span>
          </div>
          <div className="mt-1.5 h-3 w-full rounded-t-md border border-border-strong bg-card/80">
            <div
              className="mx-auto h-full bg-ochre/35 transition-all duration-300"
              style={{ width: `${scaleWidthPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Summary specs */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border-paper bg-paper/75 p-3.5 text-xs text-ink">
          <p className="font-semibold text-ink">
            {size.imperial} · {size.metric}
          </p>
          <p className="mt-1 text-ink-muted">{size.bestFor}</p>
        </div>
        <div className="flex items-start gap-2 rounded-xl border border-terracotta/25 bg-terracotta/8 p-3.5 text-xs text-ink">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
          <p className="leading-relaxed text-ink-muted">
            <strong className="text-ink">ISO A-Series Note:</strong> A4/A3/A2
            frames use a 1:√2 ratio (slightly wider than 2:3). Pair with a custom
            window mat to avoid cropping vertical artwork edges.
          </p>
        </div>
      </div>

      <p className="mt-3 text-[11px] text-ink-muted">{caption}</p>
    </section>
  );
}
