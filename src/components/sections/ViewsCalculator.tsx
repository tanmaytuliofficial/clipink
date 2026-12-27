"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, ArrowUpRight, Calculator } from "lucide-react";
import {
  SITE_CONFIG,
  estimateViewsFromBudget,
  formatNumber,
} from "@/config/site";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ViewsCalculatorProps {
  onOpenGetClipped: () => void;
}

export function ViewsCalculator({ onOpenGetClipped }: ViewsCalculatorProps) {
  const cfg = SITE_CONFIG.calculator;
  const [budget, setBudget] = useState<number>(cfg.defaultBudget);

  const estimatedViews = useMemo(() => estimateViewsFromBudget(budget), [budget]);
  const pct = ((budget - cfg.minBudget) / (cfg.maxBudget - cfg.minBudget)) * 100;

  return (
    <section
      id="calculator"
      className="relative border-b-[3px] border-line bg-surface bg-brutal-grid px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <StickerBadge variant="acid" rotate="-rotate-2">
                <Calculator className="h-3.5 w-3.5" />
                {cfg.eyebrow}
              </StickerBadge>
              <StickerBadge variant="pink" rotate="rotate-2">
                {cfg.estimateBadge}
              </StickerBadge>
            </div>
            <h2 className="font-display text-[clamp(3rem,8vw,6.2rem)] uppercase leading-[0.88] text-paper">
              <RevealText>{cfg.headline}</RevealText>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted sm:text-base">
            {cfg.subcopy}
          </p>
        </div>

        {/* Calculator box */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Slider side */}
          <div className="border-[3px] border-paper bg-ink p-6 shadow-brutal-pink sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <label
                htmlFor="budget-slider"
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-muted"
              >
                Monthly Campaign Budget
              </label>
              <span className="font-display text-5xl leading-none text-paper tabular-nums sm:text-6xl">
                {cfg.currencySymbol}
                {formatNumber(budget)}
              </span>
            </div>

            <div className="py-4" data-cursor="SLIDE">
              <input
                id="budget-slider"
                type="range"
                min={cfg.minBudget}
                max={cfg.maxBudget}
                step={cfg.step}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="brutal-slider"
                style={{ "--slider-pct": `${pct}%` } as React.CSSProperties}
                aria-label="Campaign budget slider"
              />
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] font-bold uppercase text-muted tabular-nums">
                <span>
                  {cfg.currencySymbol}
                  {formatNumber(cfg.minBudget)}
                </span>
                <span>
                  {cfg.currencySymbol}
                  {formatNumber(cfg.maxBudget)}
                </span>
              </div>
            </div>

            {/* Quick preset pills */}
            <div className="mt-6">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                Quick Presets
              </div>
              <div className="flex flex-wrap gap-2">
                {cfg.presets.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBudget(val)}
                    aria-pressed={budget === val}
                    className={`rounded-full border-2 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tabular-nums transition-colors ${
                      budget === val
                        ? "border-ink bg-acid text-ink"
                        : "border-line bg-surface text-paper hover:border-paper"
                    }`}
                  >
                    {cfg.currencySymbol}
                    {formatNumber(val)}
                  </button>
                ))}
              </div>
            </div>

            {/* Single editable rate readout */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t-2 border-line pt-5 font-mono text-xs uppercase">
              <span className="text-muted">
                {cfg.rateLabel} (editable in <code className="text-paper">site.ts</code>)
              </span>
              <span className="border-2 border-acid bg-acid/10 px-3 py-1 font-bold text-acid tabular-nums">
                {cfg.currencySymbol}
                {cfg.ratePer1000Views.toFixed(2)} / 1,000 VIEWS
              </span>
            </div>
          </div>

          {/* Result side */}
          <div className="relative flex flex-col justify-between border-[3px] border-ink bg-acid p-6 text-ink shadow-brutal-paper sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-3">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em]">
                Estimated Views
              </span>
              <span className="inline-block rotate-3 border-2 border-ink bg-pink px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-brutal-sm-ink">
                {cfg.estimateBadge}
              </span>
            </div>

            <div className="my-8">
              <div
                aria-live="polite"
                className="font-display text-[clamp(3.6rem,8vw,6.2rem)] leading-[0.86] tracking-tight text-ink tabular-nums"
              >
                {formatNumber(estimatedViews)}
              </div>
              <div className="mt-2 font-mono text-xs font-bold uppercase tracking-widest">
                ESTIMATED VIEWS • NOT GUARANTEED
              </div>
            </div>

            <div className="space-y-4">
              <p className="flex items-start gap-2 border-2 border-ink bg-paper/90 p-3 font-mono text-[11px] leading-snug text-ink">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{cfg.disclaimer}</span>
              </p>

              <MagneticButton
                burstOnClick
                cursorLabel="LOCK"
                strength={0.16}
                onClick={onOpenGetClipped}
                className="flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-ink px-6 py-4 font-display text-2xl uppercase tracking-wide text-acid transition-colors hover:bg-pink hover:text-ink"
              >
                {cfg.ctaLabel}
                <ArrowUpRight className="h-5 w-5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
