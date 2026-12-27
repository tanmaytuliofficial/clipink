"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Flame, Scissors } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { LazyReel } from "@/components/ui/LazyReel";

interface HeroProps {
  ready: boolean;
  onOpenGetClipped: () => void;
}

export function Hero({ ready, onOpenGetClipped }: HeroProps) {
  const { scrollTo, reducedMotion } = useSmoothScroll();

  const colA = SITE_CONFIG.showcase.clips.slice(0, 3);
  const colB = SITE_CONFIG.showcase.clips.slice(3, 6);

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b-[3px] border-line bg-ink bg-brutal-grid"
    >
      {/* Loud color corner accents (flat brutalist, zero purple gradients) */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 border-[3px] border-pink/30 rotate-12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -left-16 h-40 w-40 border-[3px] border-acid/25 -rotate-6"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24 lg:pt-16">
        {/* Left copy column */}
        <div className="relative z-10 lg:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <StickerBadge variant="pink" rotate="-rotate-2">
              <Flame className="h-3.5 w-3.5" />
              {SITE_CONFIG.hero.badge}
            </StickerBadge>
            <StickerBadge variant="ink" rotate="rotate-1">
              <Scissors className="h-3.5 w-3.5 text-acid" />
              {SITE_CONFIG.brand.statusLabel}
            </StickerBadge>
          </div>

          <h1 className="font-display uppercase leading-[0.86] tracking-[-0.02em] text-paper text-[clamp(3.9rem,12vw,9.2rem)]">
            {SITE_CONFIG.hero.headlineLines.map((line, i) => (
              <RevealText
                key={line}
                immediate={ready}
                delay={0.08 * i}
                className={
                  i === 1
                    ? "text-acid"
                    : i === 2
                    ? "text-paper"
                    : "text-paper"
                }
              >
                {line}
              </RevealText>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={ready || reducedMotion ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg"
          >
            {SITE_CONFIG.hero.subcopy}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={ready || reducedMotion ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton
              burstOnClick
              cursorLabel="BOOM"
              onClick={onOpenGetClipped}
              className="flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-acid px-8 py-4 font-display text-2xl uppercase tracking-wide text-ink shadow-brutal-pink transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:w-auto sm:text-3xl"
            >
              {SITE_CONFIG.hero.primaryCta}
              <ArrowUpRight className="h-6 w-6 stroke-[2.6]" />
            </MagneticButton>

            <MagneticButton
              burstOnClick
              cursorLabel="JOIN"
              onClick={() => scrollTo("#join-clipper")}
              className="flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-paper bg-ink px-8 py-4 font-display text-2xl uppercase tracking-wide text-paper shadow-brutal-acid transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 sm:w-auto sm:text-3xl"
            >
              {SITE_CONFIG.hero.secondaryCta}
              <ArrowDownRight className="h-6 w-6 stroke-[2.6]" />
            </MagneticButton>
          </motion.div>

          {/* Honest platform chips + placeholder label */}
          <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
            {SITE_CONFIG.hero.floatingTags.map((tag) => (
              <span
                key={tag}
                className="border-2 border-line bg-surface px-2.5 py-1 text-paper"
              >
                {tag}
              </span>
            ))}
            <span className="ml-1 text-[10px] text-muted">
              {SITE_CONFIG.hero.metaNote}
            </span>
          </div>
        </div>

        {/* Right floating 9:16 phone mockups */}
        <div className="relative z-10 lg:col-span-5">
          {/* Mobile sticker strip kept outside phone cards so titles never overlap */}
          <div className="mb-3 flex items-center justify-center gap-3 sm:hidden">
            <StickerBadge variant="acid" rotate="-rotate-2">
              9:16 VERTICAL
            </StickerBadge>
            <StickerBadge variant="pink" rotate="rotate-2">
              AUTO-FEED DEMO
            </StickerBadge>
          </div>

          <div className="relative mx-auto flex h-[340px] max-w-[460px] items-center justify-center gap-3 px-2 sm:h-[520px] sm:gap-5 sm:px-0">
            {/* Desktop floating sticker badges */}
            <div className="hidden sm:block sm:absolute sm:-left-4 sm:top-6 sm:z-30">
              <StickerBadge variant="acid" rotate="-rotate-6">
                9:16 VERTICAL
              </StickerBadge>
            </div>
            <div className="hidden sm:block sm:absolute sm:-right-4 sm:bottom-10 sm:z-30">
              <StickerBadge variant="pink" rotate="rotate-6">
                AUTO-FEED DEMO
              </StickerBadge>
            </div>

            {/* Phone 1 — tilted left, auto-scroll up */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -10, 0] }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="reel-pause relative h-[305px] w-[156px] shrink-0 -rotate-2 overflow-hidden border-[3px] border-paper bg-ink p-1.5 shadow-brutal-acid sm:h-[470px] sm:w-[220px] sm:-rotate-3 sm:border-[4px] sm:p-2"
            >
              {/* Notch */}
              <div className="pointer-events-none absolute left-1/2 top-1.5 z-20 h-3 w-12 -translate-x-1/2 border-2 border-line bg-ink sm:top-2 sm:h-3.5 sm:w-16" />
              <div className="h-full w-full overflow-hidden">
                <div className="flex flex-col gap-3 animate-reel-up will-change-transform">
                  {[...colA, ...colA].map((clip, i) => (
                    <LazyReel key={`p1-${clip.id}-${i}`} clip={clip} compact />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Phone 2 — tilted right, auto-scroll down */}
            <motion.div
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, 12, 0] }
              }
              transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
              className="reel-pause relative mt-7 h-[290px] w-[150px] shrink-0 rotate-2 overflow-hidden border-[3px] border-paper bg-ink p-1.5 shadow-brutal-pink sm:mt-14 sm:h-[445px] sm:w-[210px] sm:rotate-3 sm:border-[4px] sm:p-2"
            >
              {/* Notch */}
              <div className="pointer-events-none absolute left-1/2 top-1.5 z-20 h-3 w-12 -translate-x-1/2 border-2 border-line bg-ink sm:top-2 sm:h-3.5 sm:w-16" />
              <div className="h-full w-full overflow-hidden">
                <div className="flex flex-col gap-3 animate-reel-down will-change-transform">
                  {[...colB, ...colB].map((clip, i) => (
                    <LazyReel key={`p2-${clip.id}-${i}`} clip={clip} compact />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
