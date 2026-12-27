"use client";

import React from "react";
import { SITE_CONFIG } from "@/config/site";

export function Marquee() {
  const items = SITE_CONFIG.marquee.items;
  const secondary = SITE_CONFIG.marquee.secondaryItems;

  return (
    <section
      aria-label="Formats marquee"
      className="relative z-20 overflow-x-clip border-b-[3px] border-line bg-ink py-8 sm:py-10"
    >
      {/* Primary acid lime tilted strip */}
      <div className="marquee-wrap -mx-4 -rotate-1 border-y-[3px] border-ink bg-acid py-3.5 text-ink shadow-brutal-sm-pink sm:py-4">
        <div className="flex w-max animate-marquee-left items-center gap-0 will-change-transform">
          {[...items, ...items, ...items, ...items].map((word, idx) => (
            <span
              key={`m1-${idx}`}
              className="flex items-center font-display text-3xl uppercase leading-none tracking-wide sm:text-5xl"
            >
              <span className="px-5 sm:px-7">{word}</span>
              <span className="inline-block h-3 w-3 rotate-45 bg-ink" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Secondary hot pink counter-strip */}
      <div className="marquee-wrap -mx-4 mt-3 rotate-1 border-y-[3px] border-ink bg-pink py-2 text-ink">
        <div className="flex w-max animate-marquee-right items-center gap-0 will-change-transform">
          {[...secondary, ...secondary, ...secondary, ...secondary].map(
            (phrase, idx) => (
              <span
                key={`m2-${idx}`}
                className="flex items-center font-mono text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
              >
                <span className="px-5 sm:px-8">{phrase}</span>
                <span aria-hidden="true">{"///"}</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
