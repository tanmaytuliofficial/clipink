"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Scissors, VideoOff } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { StickerBadge } from "@/components/ui/StickerBadge";

interface ClipShard {
  id: number;
  num: string;
  platform: "TIKTOK" | "REELS" | "SHORTS";
  accent: "acid" | "pink" | "paper";
  /** Normalized radial angle (radians) */
  angle: number;
  /** Ring factor (0 = inner frame around center plate, 1 = outer border ring) */
  isInner: boolean;
  /** Deterministic jitter in [-1, 1] */
  jitterX: number;
  jitterY: number;
  rot: number;
  delayRatio: number;
}

const PLATFORMS: Array<"TIKTOK" | "REELS" | "SHORTS"> = [
  "TIKTOK",
  "REELS",
  "SHORTS",
];

const ACCENTS: Array<"acid" | "pink" | "paper"> = ["acid", "pink", "paper"];

/** Deterministic 30-clip polar layout (zero Math.random -> zero hydration mismatch) */
function buildClipShards(total: number): ClipShard[] {
  return Array.from({ length: total }, (_, i) => {
    const isInner = i < 12;
    const ringIndex = isInner ? i : i - 12;
    const ringCount = isInner ? 12 : total - 12;
    const angle =
      (ringIndex / ringCount) * Math.PI * 2 + (isInner ? -0.18 : 0.14);

    const jitterX = (((i * 37) % 19) - 9) / 9;
    const jitterY = (((i * 53) % 17) - 8) / 8;

    return {
      id: i,
      num: String(i + 1).padStart(2, "0"),
      platform: PLATFORMS[i % 3],
      accent: ACCENTS[(i + Math.floor(i / 3)) % 3],
      angle,
      isInner,
      jitterX,
      jitterY,
      rot: (((i * 29) % 30) - 15) * (isInner ? 0.85 : 1.15),
      delayRatio: (i % 10) * 0.018,
    };
  });
}

const SHARD_STYLE = {
  acid: "bg-acid text-ink border-ink shadow-[3px_3px_0px_#ff2e93]",
  pink: "bg-pink text-ink border-ink shadow-[3px_3px_0px_#ccff00]",
  paper: "bg-paper text-ink border-ink shadow-[3px_3px_0px_#ccff00]",
} as const;

export function ProblemExplosion() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deadCardRef = useRef<HTMLDivElement>(null);
  const sliceLineHRef = useRef<HTMLDivElement>(null);
  const sliceLineVRef = useRef<HTMLDivElement>(null);
  const beforeHeaderRef = useRef<HTMLDivElement>(null);
  const cutFlashRef = useRef<HTMLDivElement>(null);
  const afterPlateRef = useRef<HTMLDivElement>(null);
  const shardsRef = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const { reducedMotion } = useSmoothScroll();
  const shards = useMemo(
    () => buildClipShards(SITE_CONFIG.problem.totalClips),
    []
  );

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current || !stageRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const setupTimeline = (isMobile: boolean) => {
      const ctx = gsap.context(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Safe zone accounts for sticky 72px navbar (top) + 74px scroll progress bar (bottom)
        const safeTop = 86;
        const safeBottom = 76;
        const safeW = Math.min(vw - (isMobile ? 24 : 56), 1340);
        const safeH = Math.max(360, vh - safeTop - safeBottom);

        const shardBaseW = isMobile ? 54 : 84;
        const shardBaseH = shardBaseW * (16 / 9);

        const scaleInner = isMobile ? 0.8 : 0.92;
        const scaleOuter = isMobile ? 0.72 : 0.8;

        const maxRxOuter = Math.max(
          105,
          safeW / 2 - (shardBaseW * scaleOuter) / 2 - 8
        );
        const maxRyOuter = Math.max(
          135,
          safeH / 2 - (shardBaseH * scaleOuter) / 2 - 8
        );

        // Inner ring frames the center plate cleanly without tucking behind text
        const rxInner = isMobile ? maxRxOuter * 0.74 : Math.max(255, maxRxOuter * 0.62);
        const ryInner = isMobile ? maxRyOuter * 0.74 : Math.max(175, maxRyOuter * 0.62);

        const shardNodes = shardsRef.current.filter(
          (el): el is HTMLDivElement => el !== null
        );

        gsap.set(shardNodes, {
          opacity: 0,
          scale: 0.15,
          x: 0,
          y: 0,
          rotation: 0,
        });
        gsap.set(sliceLineHRef.current, { scaleX: 0, opacity: 0 });
        gsap.set(sliceLineVRef.current, { scaleY: 0, opacity: 0 });
        gsap.set(cutFlashRef.current, { opacity: 0, scale: 0.88 });
        gsap.set(afterPlateRef.current, { opacity: 0, scale: 0.82, y: 18 });
        gsap.set(progressBarRef.current, { scaleX: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: isMobile ? "+=1800" : "+=2200",
            pin: stageRef.current,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          progressBarRef.current,
          { scaleX: 1, ease: "none", duration: 1 },
          0
        );

        // Phase 1 (0 -> 0.2): Tension on the single stalled 16:9 video
        tl.to(
          deadCardRef.current,
          {
            scale: 0.94,
            rotation: -1.5,
            duration: 0.2,
            ease: "power2.in",
          },
          0
        );

        // Fade header out cleanly BEFORE vertical cutline flashes across the safe zone
        tl.to(
          beforeHeaderRef.current,
          { opacity: 0, y: -28, duration: 0.12, ease: "power2.in" },
          0.16
        );

        // Phase 2 (0.24 -> 0.38): Razor cutlines slash across the video frame
        tl.to(
          sliceLineHRef.current,
          { scaleX: 1, opacity: 1, duration: 0.1, ease: "power3.out" },
          0.22
        );
        tl.to(
          sliceLineVRef.current,
          { scaleY: 1, opacity: 1, duration: 0.1, ease: "power3.out" },
          0.25
        );
        tl.to(
          cutFlashRef.current,
          { opacity: 1, scale: 1, duration: 0.08, ease: "power2.out" },
          0.28
        );

        // Phase 3 (0.34 -> 0.78): Explode cleanly into 30 clamped vertical 9:16 shards
        tl.to(
          deadCardRef.current,
          {
            scale: 1.32,
            opacity: 0,
            duration: 0.13,
            ease: "power3.in",
          },
          0.33
        );
        tl.to(
          [sliceLineHRef.current, sliceLineVRef.current, cutFlashRef.current],
          { opacity: 0, duration: 0.1, ease: "power2.out" },
          0.36
        );

        shardNodes.forEach((node, i) => {
          const s = shards[i];
          const baseRx = s.isInner ? rxInner : maxRxOuter;
          const baseRy = s.isInner ? ryInner : maxRyOuter;

          // Keep strictly clamped within the safe viewport box so zero clipping happens
          const rawX = Math.cos(s.angle) * baseRx + s.jitterX * (isMobile ? 10 : 18);
          const rawY = Math.sin(s.angle) * baseRy + s.jitterY * (isMobile ? 10 : 16);

          const clampedX = Math.max(-maxRxOuter, Math.min(maxRxOuter, rawX));
          const clampedY = Math.max(-maxRyOuter, Math.min(maxRyOuter, rawY));

          // Extra guard: push clips positioned right behind the center plate outward vertically
          const plateHalfW = isMobile ? 132 : 205;
          const plateHalfH = isMobile ? 96 : 122;
          const finalX = clampedX;
          let finalY = clampedY;
          if (Math.abs(finalX) < plateHalfW && Math.abs(finalY) < plateHalfH) {
            finalY = (finalY >= 0 ? 1 : -1) * Math.min(maxRyOuter, plateHalfH + (isMobile ? 34 : 52));
          }

          tl.to(
            node,
            {
              opacity: 1,
              x: finalX,
              y: finalY,
              rotation: s.rot,
              scale: s.isInner ? scaleInner : scaleOuter,
              duration: 0.34,
              ease: "power3.out",
            },
            0.34 + s.delayRatio
          );
        });

        // Reveal center outcome plate
        tl.to(
          afterPlateRef.current,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.22,
            ease: "back.out(1.4)",
          },
          0.56
        );

        // Hold final composition cleanly before unpinning
        tl.to({}, { duration: 0.18 }, 0.82);
      }, sectionRef);

      return () => ctx.revert();
    };

    mm.add("(max-width: 767px)", () => setupTimeline(true));
    mm.add("(min-width: 768px)", () => setupTimeline(false));

    return () => mm.revert();
  }, [reducedMotion, shards]);

  // Accessible static fallback for prefers-reduced-motion
  if (reducedMotion) {
    return (
      <section
        id="problem"
        className="border-b-[3px] border-line bg-ink px-4 py-20 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div className="max-w-3xl">
            <StickerBadge variant="pink" rotate="-rotate-2">
              {SITE_CONFIG.problem.eyebrow}
            </StickerBadge>
            <h2 className="mt-4 font-display text-5xl uppercase leading-[0.88] text-paper sm:text-7xl">
              {SITE_CONFIG.problem.beforeHeadline}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-lg">
              {SITE_CONFIG.problem.beforeSub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="border-[3px] border-line bg-surface p-6 lg:col-span-5">
              <div className="flex aspect-video w-full flex-col justify-between border-2 border-line bg-ink p-4">
                <span className="inline-block w-fit border border-muted px-2 py-0.5 font-mono text-[10px] uppercase text-muted">
                  {SITE_CONFIG.problem.deadCardBadge}
                </span>
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <VideoOff className="h-4 w-4 text-pink" />
                  {SITE_CONFIG.problem.deadCardStatus}
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase text-muted">
                {SITE_CONFIG.problem.deadCardCaption}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h3 className="mb-4 font-display text-4xl uppercase text-acid sm:text-6xl">
                {SITE_CONFIG.problem.afterHeadline}
              </h3>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
                {shards.map((shard) => (
                  <div
                    key={shard.id}
                    className={`flex aspect-[9/16] flex-col justify-between border-2 p-1.5 ${SHARD_STYLE[shard.accent]}`}
                  >
                    <span className="font-mono text-[9px] font-bold">
                      {shard.platform.slice(0, 2)}
                    </span>
                    <span className="font-display text-sm leading-none">
                      #{shard.num}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="problem"
      ref={sectionRef}
      className="relative overflow-x-clip border-b-[3px] border-line bg-ink"
    >
      {/* Full viewport pinned container with safe padding clearing sticky 72px header and bottom bar */}
      <div
        ref={stageRef}
        className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-ink bg-brutal-stripes-dark"
      >
        {/* Safe inner explosion coordinate frame strictly between navbar and progress rail */}
        <div className="absolute inset-x-0 bottom-[74px] top-[80px] flex items-center justify-center px-3 sm:px-6">
          {/* Before headline positioned cleanly at top of safe frame (never shifts center!) */}
          <div
            ref={beforeHeaderRef}
            className="pointer-events-none absolute inset-x-0 top-1 z-20 mx-auto max-w-3xl px-4 text-center will-change-transform sm:top-3"
          >
            <StickerBadge variant="pink" rotate="-rotate-2" className="mb-2.5">
              {SITE_CONFIG.problem.eyebrow}
            </StickerBadge>
            <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.6rem)] uppercase leading-[0.88] text-paper">
              {SITE_CONFIG.problem.beforeHeadline}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-xs text-paper/75 sm:text-sm">
              {SITE_CONFIG.problem.beforeSub}
            </p>
          </div>

          {/* Single dying 16:9 long video — centered slightly lower in frame to stay well below heading */}
          <div
            ref={deadCardRef}
            className="relative z-10 mt-28 w-full max-w-[440px] border-[3px] border-paper/60 bg-surface p-2.5 shadow-[8px_8px_0px_#262626] will-change-transform sm:mt-32 sm:max-w-[500px] sm:p-4"
          >
            <div className="relative flex aspect-video w-full flex-col justify-between border-2 border-line bg-[#0f0f0f] p-3.5 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="border border-paper/30 bg-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
                  {SITE_CONFIG.problem.deadCardBadge}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-pink">
                  <VideoOff className="h-3.5 w-3.5" />
                  STALLED
                </span>
              </div>

              <div className="my-auto flex flex-col items-center gap-2.5 text-center">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-line bg-surface text-muted sm:h-12 sm:w-12">
                  <Play className="h-5 w-5" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/75 sm:text-sm">
                  {SITE_CONFIG.problem.deadCardStatus}
                </div>
                <div className="flex h-5 w-full max-w-[260px] items-end border-b-2 border-line">
                  <div className="h-[2px] w-full bg-pink/80" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-wider text-muted sm:text-[9px]">
                <span>1:12:04 RAW UPLOAD</span>
                <span className="truncate">{SITE_CONFIG.problem.deadCardCaption}</span>
              </div>
            </div>
          </div>

          {/* Razor cutlines strictly inside safe stage box */}
          <div
            ref={sliceLineHRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[4px] -translate-y-1/2 bg-acid shadow-[0_0_0_2px_#0a0a0a] will-change-transform"
          />
          <div
            ref={sliceLineVRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-30 w-[4px] -translate-x-1/2 bg-pink shadow-[0_0_0_2px_#0a0a0a] will-change-transform"
          />

          {/* Slice flash banner */}
          <div
            ref={cutFlashRef}
            aria-hidden="true"
            className="pointer-events-none absolute z-30 -rotate-2 border-[3px] border-ink bg-acid px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink shadow-brutal-sm-pink will-change-transform sm:text-sm"
          >
            <Scissors className="mr-2 inline h-4 w-4" />
            {SITE_CONFIG.problem.cutBanner}
          </div>

          {/* 30 exploding 9:16 vertical clip shards anchored at TRUE center of safe frame */}
          {shards.map((shard, idx) => (
            <div
              key={shard.id}
              ref={(el) => {
                shardsRef.current[idx] = el;
              }}
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 z-10 flex aspect-[9/16] w-[54px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between border-2 p-1 will-change-transform sm:w-[84px] sm:p-2 ${SHARD_STYLE[shard.accent]}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[6px] font-bold uppercase sm:text-[9px]">
                  {shard.platform}
                </span>
                <span className="h-1 w-1 rounded-full bg-ink sm:h-1.5 sm:w-1.5" />
              </div>
              <div className="font-display text-sm leading-none sm:text-2xl">
                #{shard.num}
              </div>
              <div className="flex items-center justify-between border-t border-ink/30 pt-0.5 sm:pt-1">
                <span className="font-mono text-[6px] font-bold uppercase sm:text-[7px]">
                  9:16
                </span>
                <Play className="h-2 w-2 fill-current sm:h-2.5 sm:w-2.5" />
              </div>
            </div>
          ))}

          {/* Outcome center plate anchored cleanly over true center */}
          <div
            ref={afterPlateRef}
            className="pointer-events-none absolute left-1/2 top-1/2 z-40 w-[min(86vw,410px)] -translate-x-1/2 -translate-y-1/2 border-[4px] border-paper bg-ink px-5 py-5 text-center shadow-brutal-acid will-change-transform sm:px-8 sm:py-6"
          >
            <StickerBadge variant="acid" rotate="-rotate-2" className="mb-2.5">
              OUTPUT MULTIPLIED
            </StickerBadge>
            <h3 className="font-display text-[clamp(2.2rem,5.4vw,4.3rem)] uppercase leading-[0.88] text-acid">
              {SITE_CONFIG.problem.afterHeadline}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-paper/90 sm:text-sm">
              {SITE_CONFIG.problem.afterSub}
            </p>
          </div>
        </div>

        {/* Dedicated bottom progress rail (zero clip overlap!) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex h-[74px] flex-col items-center justify-center bg-ink/90 px-4 border-t-2 border-line/70">
          <div className="w-[min(90vw,360px)] space-y-1.5 text-center">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-paper/80">
              {SITE_CONFIG.problem.scrollHint}
            </div>
            <div className="h-2.5 w-full overflow-hidden border-2 border-paper bg-surface">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-acid will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
