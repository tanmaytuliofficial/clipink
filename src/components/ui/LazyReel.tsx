"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Scissors } from "lucide-react";
import type { ClipItem } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const ACCENT_BG = {
  acid: {
    base: "bg-acid text-ink",
    chip: "bg-ink text-acid border-ink",
    bar: "bg-ink",
    stroke: "border-ink/25",
    badge: "bg-pink text-ink",
  },
  pink: {
    base: "bg-pink text-ink",
    chip: "bg-ink text-pink border-ink",
    bar: "bg-ink",
    stroke: "border-ink/25",
    badge: "bg-acid text-ink",
  },
  paper: {
    base: "bg-paper text-ink",
    chip: "bg-ink text-paper border-ink",
    bar: "bg-ink",
    stroke: "border-ink/20",
    badge: "bg-acid text-ink",
  },
} as const;

interface LazyReelProps {
  clip: ClipItem;
  compact?: boolean;
  className?: string;
}

/**
 * 9:16 vertical clip renderer.
 * - If `clip.videoSrc` is set in src/config/site.ts, uses IntersectionObserver + preload="none"
 *   so video bytes never fetch until the card approaches the viewport.
 * - Otherwise renders an art-directed brutalist [PLACEHOLDER CLIP] card with zero fake stats.
 */
export function LazyReel({ clip, compact = false, className = "" }: LazyReelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { reducedMotion } = useSmoothScroll();
  const palette = ACCENT_BG[clip.accent];

  useEffect(() => {
    if (!clip.videoSrc) return;
    const node = containerRef.current;
    if (!node) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNearViewport(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "220px" }
    );

    const playObserver = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.35 }
    );

    preloadObserver.observe(node);
    playObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [clip.videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !clip.videoSrc) return;
    if (isVisible && !reducedMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, reducedMotion, clip.videoSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[9/16] w-full overflow-hidden border-[3px] border-paper ${palette.base} select-none ${className}`}
    >
      {clip.videoSrc ? (
        <video
          ref={videoRef}
          src={nearViewport ? clip.videoSrc : undefined}
          poster={clip.posterSrc}
          preload="none"
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-3.5 md:p-4">
          {/* Background kinetic brutalist pattern */}
          {clip.pattern === "grid" && (
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #0a0a0a 1px, transparent 1px), linear-gradient(to bottom, #0a0a0a 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          )}
          {clip.pattern === "stripes" && (
            <div
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, #0a0a0a, #0a0a0a 8px, transparent 8px, transparent 20px)",
              }}
            />
          )}
          {clip.pattern === "rings" && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
              <div className="h-[130%] w-[130%] rounded-full border-[3px] border-ink" />
              <div className="absolute h-[85%] w-[85%] rounded-full border-[3px] border-ink" />
              <div className="absolute h-[42%] w-[42%] rounded-full border-[3px] border-ink" />
            </div>
          )}
          {clip.pattern === "split" && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] bg-ink opacity-50" />
          )}

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className={`border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${palette.chip}`}
            >
              {clip.platform}
            </span>
            <span className="border-2 border-ink bg-ink px-1.5 py-0.5 font-mono text-[10px] font-bold text-paper tabular-nums">
              {clip.duration}
            </span>
          </div>

          {/* Center kinetic graphic */}
          <div className="relative z-10 my-auto flex flex-col items-start gap-2.5">
            {clip.pattern === "waveform" && (
              <div className="mb-1 flex h-12 items-end gap-1" aria-hidden="true">
                {[0.5, 0.9, 0.35, 1, 0.6, 0.85, 0.45, 0.95, 0.55].map(
                  (h, idx) => (
                    <span
                      key={idx}
                      className={`w-2 ${palette.bar} animate-eq-bar`}
                      style={{
                        height: `${h * 100}%`,
                        animationDelay: `${idx * 0.12}s`,
                      }}
                    />
                  )
                )}
              </div>
            )}

            {clip.pattern === "split" && (
              <div className="mb-1 flex w-full flex-col gap-1.5" aria-hidden="true">
                <div className="h-6 w-3/4 border-2 border-ink bg-ink/15 px-2 font-mono text-[9px] font-bold leading-5 uppercase">
                  CAM A • HOOK
                </div>
                <div className="ml-auto h-6 w-3/4 border-2 border-ink bg-ink px-2 font-mono text-[9px] font-bold leading-5 text-paper uppercase">
                  CAM B • REACTION
                </div>
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
              <Scissors className="h-3 w-3" />
              {compact ? "SAMPLE" : "PLACEHOLDER"}
            </div>

            <div
              className={`font-display uppercase leading-[0.9] tracking-tight ${
                compact ? "text-2xl" : "text-3xl md:text-4xl"
              }`}
            >
              {clip.title}
            </div>

            {!compact && (
              <div className="border-2 border-ink bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">
                {clip.label}
              </div>
            )}
          </div>

          {/* Bottom caption simulation strip (no fake views/likes!) */}
          <div className="relative z-10 flex items-end justify-between gap-2 pt-2 border-t-2 border-ink/30">
            <div className="min-w-0">
              <div className="font-mono text-[9px] font-bold uppercase tracking-widest opacity-80">
                {clip.category}
              </div>
              {!compact && (
                <div className="truncate font-mono text-[10px] font-bold uppercase">
                  {clip.placeholderNote}
                </div>
              )}
            </div>
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink ${palette.badge}`}
              aria-hidden="true"
            >
              <Play className="h-4 w-4 fill-current" />
            </span>
          </div>
        </div>
      )}

      {/* Subtle corner badge when real video is mounted */}
      {clip.videoSrc && (
        <div className="pointer-events-none absolute left-2.5 top-2.5 border-2 border-ink bg-acid px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
          {clip.platform}
        </div>
      )}
    </div>
  );
}
