"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface LoaderScreenProps {
  onDone: () => void;
}

export function LoaderScreen({ onDone }: LoaderScreenProps) {
  const { setScrollLocked } = useSmoothScroll();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = requestAnimationFrame(() => {
        setVisible(false);
        setScrollLocked(false);
        onDone();
      });
      return () => cancelAnimationFrame(id);
    }

    setScrollLocked(true);
    const duration = SITE_CONFIG.loader.durationMs;
    const start = performance.now();
    let rafId = 0;
    let closeTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Punchy cubic ease-out so it snaps quickly toward 100
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          setVisible(false);
          setScrollLocked(false);
          onDone();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
      setScrollLocked(false);
    };
  }, [onDone, setScrollLocked]);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
    setScrollLocked(false);
    onDone();
  };

  const formatted = String(progress).padStart(3, "0");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader-curtain"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-paper md:p-10 border-b-4 border-acid"
          role="status"
          aria-live="polite"
          aria-label={`Loading ${SITE_CONFIG.brand.name}`}
        >
          {/* Top row */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-block h-3 w-3 bg-acid animate-pulse" />
              <span className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                {SITE_CONFIG.loader.eyebrow}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border-2 border-paper/40 px-4 py-1 font-mono text-[11px] uppercase tracking-widest text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink"
            >
              SKIP
            </button>
          </div>

          {/* Center counter */}
          <div className="my-auto flex flex-col items-start">
            <div className="mb-3 inline-block -rotate-2 border-2 border-ink bg-pink px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-ink shadow-brutal-sm-ink">
              9:16 FEED READY
            </div>
            <div className="flex w-full items-end justify-between gap-4">
              <span className="font-display text-[clamp(5.5rem,24vw,17rem)] leading-[0.82] tracking-tight tabular-nums text-acid">
                {formatted}
              </span>
              <span className="mb-3 font-display text-[clamp(1.75rem,5vw,4.5rem)] leading-none text-paper">
                %
              </span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="space-y-3">
            <div className="h-5 w-full overflow-hidden border-[3px] border-paper bg-surface">
              <div
                className="h-full bg-acid transition-none will-change-transform"
                style={{
                  transform: `scaleX(${progress / 100})`,
                  transformOrigin: "left center",
                }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted">
              <span>{SITE_CONFIG.loader.label}</span>
              <span>REELS • SHORTS • TIKTOK</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
