"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Scissors, TrendingUp, Upload } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";

const STEP_ICONS = [Upload, Scissors, Layers, TrendingUp];

const ACCENT_MAP = {
  acid: {
    card: "border-paper bg-surface hover:border-acid",
    num: "text-acid",
    iconBox: "bg-acid text-ink border-ink",
    tag: "bg-acid text-ink",
  },
  pink: {
    card: "border-paper bg-surface hover:border-pink",
    num: "text-pink",
    iconBox: "bg-pink text-ink border-ink",
    tag: "bg-pink text-ink",
  },
  paper: {
    card: "border-paper bg-surface hover:border-paper",
    num: "text-paper",
    iconBox: "bg-paper text-ink border-ink",
    tag: "bg-paper text-ink",
  },
} as const;

export function HowItWorks() {
  const { reducedMotion } = useSmoothScroll();

  return (
    <section
      id="how-it-works"
      className="relative border-b-[3px] border-line bg-ink px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <StickerBadge variant="acid" rotate="-rotate-2" className="mb-4">
              {SITE_CONFIG.howItWorks.eyebrow}
            </StickerBadge>
            <h2 className="font-display text-[clamp(3rem,8vw,6.2rem)] uppercase leading-[0.88] text-paper">
              <RevealText>{SITE_CONFIG.howItWorks.headline}</RevealText>
            </h2>
          </div>
          <p className="max-w-md text-base text-muted sm:text-lg">
            {SITE_CONFIG.howItWorks.subcopy}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SITE_CONFIG.howItWorks.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            const style = ACCENT_MAP[step.accent];

            return (
              <motion.article
                key={step.num}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col justify-between border-[3px] p-6 shadow-brutal-paper transition-transform duration-200 hover:-translate-y-1.5 ${style.card}`}
              >
                {/* Connector arrow between cards on xl screens */}
                {i < SITE_CONFIG.howItWorks.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 border-2 border-ink bg-acid p-1 text-ink xl:flex"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[3]" />
                  </span>
                )}

                <div>
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-6xl leading-none tabular-nums ${style.num}`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center border-2 shadow-brutal-sm-ink ${style.iconBox}`}
                    >
                      <Icon className="h-6 w-6 stroke-[2.3]" />
                    </span>
                  </div>

                  <span
                    className={`mb-3 inline-block border-2 border-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest ${style.tag}`}
                  >
                    {step.tag}
                  </span>

                  <h3 className="font-display text-3xl uppercase leading-[0.95] text-paper sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/80">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 h-1.5 w-full bg-line">
                  <div
                    className="h-full bg-acid"
                    style={{ width: `${(i + 1) * 25}%` }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
