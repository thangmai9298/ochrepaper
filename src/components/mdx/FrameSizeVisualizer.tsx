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
  { id: "8x12", imperial: "8 × 12 in", metric: "20 × 30 cm", widthIn: 8, heightIn: 12, bestFor: "Desks, bookshelves & compact gallery groupings" },
  { id: "12x18", imperial: "12 × 18 in", metric: "30 × 45 cm", widthIn: 12, heightIn: 18, bestFor: "Hallways, bedside pairs & studio alcoves" },
  { id: "16x24", imperial: "16 × 24 in", metric: "40 × 60 cm", widthIn: 16, heightIn: 24, bestFor: "Diptychs over sideboards & medium dining walls" },
  { id: "20x30", imperial: "20 × 30 in", metric: "50 × 75 cm", widthIn: 20, heightIn: 30, bestFor: "Reading nooks, entry consoles & tall stairwells" },
  { id: "24x36", imperial: "24 × 36 in", metric: "60 × 90 cm", widthIn: 24, heightIn: 36, bestFor: "Statement living room focal points above a sofa" },
];

const MAT_OPTIONS = [
  { id: "none", label: "No Mat", borderIn: 0 },
  { id: "2in", label: '2" Cotton Mat', borderIn: 2 },
  { id: "3in", label: '3" Museum Mat', borderIn: 3 },
];

const FRAME_FINISHES = [
  { id: "oak", label: "Natural Oak", color: "#B89262", inner: "#8E6A41" },
  { id: "walnut", label: "Warm Walnut", color: "#5C3D28", inner: "#3D2719" },
  { id: "black", label: "Matte Black", color: "#2B2B2B", inner: "#141414" },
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
  paletteHex = ["#C68B3C", "#A44A3F", "#E8DCC8", "#2B2B2B"],
  caption = "Interactive 2:3 proportion preview scaled against a 72-inch (183 cm) sofa reference line.",
}: FrameSizeVisualizerProps) {
  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize);
  const [matId, setMatId] = useState(showMatOption ? "2in" : "none");
  const [finishId, setFinishId] = useState("oak");

  const size = FRAME_SIZES.find((i) => i.id === selectedSizeId) ?? FRAME_SIZES[2];
  const mat = MAT_OPTIONS.find((i) => i.id === matId) ?? MAT_OPTIONS[0];
  const finish = FRAME_FINISHES.find((i) => i.id === finishId) ?? FRAME_FINISHES[0];

  const outerWidthIn = size.widthIn + mat.borderIn * 2 + 1.5;
  const outerHeightIn = size.heightIn + mat.borderIn * 2 + 1.5;
  const outerWidthCm = Math.round(outerWidthIn * 2.54);
  const outerHeightCm = Math.round(outerHeightIn * 2.54);

  const scaleWidthPct = Math.min(48, (outerWidthIn / 72) * 100);
  const artWidthPx = size.widthIn * 3.6;
  const matPaddingPx = mat.borderIn * 3.6;

  return (
    <section
      className="not-prose my-8 border border-faint-line bg-card-white p-5 sm:p-6"
      aria-label="Interactive 2:3 Frame Size Visualizer"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-faint-line pb-4">
        <div>
          <p className="type-label inline-flex items-center gap-1.5 uppercase text-graphite">
            <Frame className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            Interactive 2:3 Visualizer
          </p>
          <h4 className="mt-1 font-broadsheet text-[20px] tracking-[0.04em] text-ink">
            Vertical Print Scale &amp; Mat Planner
          </h4>
        </div>
        <div className="border border-faint-line bg-page-mist px-3.5 py-2 text-right font-mono">
          <p className="text-[12px] font-medium text-ink">
            Outer: {outerWidthIn.toFixed(1)} × {outerHeightIn.toFixed(1)} in
          </p>
          <p className="text-[11px] text-graphite">
            Metric: {outerWidthCm} × {outerHeightCm} cm
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="type-label mb-2 uppercase text-graphite">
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
                  className={`rounded-[75px] border px-3.5 py-1.5 text-[12px] transition ${
                    active
                      ? "border-ink bg-ink text-card-white"
                      : "border-faint-line bg-card-white text-ink hover:border-ink"
                  }`}
                >
                  {item.imperial}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="type-label mb-2 uppercase text-graphite">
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
                  className={`inline-flex items-center gap-1.5 rounded-[75px] border px-3 py-1 text-[11px] transition ${
                    active
                      ? "border-ink bg-page-mist text-ink"
                      : "border-faint-line bg-card-white text-graphite hover:border-ink"
                  }`}
                >
                  <span className="h-2.5 w-2.5 border border-ink/20" style={{ backgroundColor: opt.color }} />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {showMatOption && (
        <div className="mt-4">
          <p className="type-label mb-2 uppercase text-graphite">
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
                  className={`rounded-[75px] border px-3.5 py-1 text-[12px] transition ${
                    active
                      ? "border-ink bg-banner-cream text-ink"
                      : "border-faint-line bg-card-white text-graphite hover:border-ink"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col items-center justify-end border border-faint-line bg-page-mist px-6 pb-5 pt-9">
        <div
          className="transition-all duration-300"
          style={{
            padding: "8px",
            backgroundColor: finish.color,
            outline: `1px solid ${finish.inner}`,
          }}
        >
          <div
            className="transition-all duration-300"
            style={{ backgroundColor: "#FFFFFF", padding: `${Math.max(0, matPaddingPx)}px` }}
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
                className="absolute inset-x-3 bottom-3 top-3 opacity-40"
                style={{ backgroundColor: paletteHex[3] || "#2B2B2B" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-card-white px-1.5 py-0.5 font-mono text-[9px] font-medium text-ink">
                  2:3
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 w-full max-w-md">
          <div className="type-label flex items-center justify-between uppercase text-graphite">
            <span className="inline-flex items-center gap-1">
              <Ruler className="h-3 w-3" aria-hidden="true" />
              Wall Scale Reference
            </span>
            <span>72 in / 183 cm Sofa</span>
          </div>
          <div className="mt-1.5 h-3 w-full border border-faint-line bg-card-white">
            <div
              className="mx-auto h-full bg-ink transition-all duration-300"
              style={{ width: `${scaleWidthPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="border border-faint-line bg-page-mist p-3.5 text-[12px] text-ink">
          <p className="font-medium">
            {size.imperial} · {size.metric}
          </p>
          <p className="mt-1 text-graphite">{size.bestFor}</p>
        </div>
        <div className="flex items-start gap-2 border-l-2 border-hi-vis-yellow bg-banner-cream p-3.5 text-[12px] text-ink">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>ISO A-Series Note:</strong> A4/A3/A2 frames use a 1:√2 ratio
            (wider than 2:3). Pair with a window mat to avoid cropping.
          </p>
        </div>
      </div>

      <p className="type-label mt-3 text-slate">{caption}</p>
    </section>
  );
}
