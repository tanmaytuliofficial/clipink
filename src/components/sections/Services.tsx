"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { SITE_CONFIG, type AudienceKey } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ServicesProps {
  onSelectAudience: (audience: AudienceKey) => void;
}

const CARD_STYLE = {
  acid: {
    wrap: "bg-acid text-ink border-ink shadow-brutal-pink",
    badge: "bg-ink text-acid border-ink",
    checkBg: "bg-ink text-acid",
    cta: "bg-ink text-paper border-ink hover:bg-pink hover:text-ink",
  },
  pink: {
    wrap: "bg-pink text-ink border-ink shadow-brutal-acid",
    badge: "bg-ink text-pink border-ink",
    checkBg: "bg-ink text-pink",
    cta: "bg-ink text-paper border-ink hover:bg-acid hover:text-ink",
  },
  paper: {
    wrap: "bg-paper text-ink border-ink shadow-brutal-acid",
    badge: "bg-ink text-paper border-ink",
    checkBg: "bg-ink text-paper",
    cta: "bg-ink text-acid border-ink hover:bg-acid hover:text-ink",
  },
} as const;

export function Services({ onSelectAudience }: ServicesProps) {
  const { reducedMotion } = useSmoothScroll();

  return (
    <section
      id="services"
      className="relative border-b-[3px] border-line bg-surface px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <StickerBadge variant="pink" rotate="rotate-2" className="mb-4">
              {SITE_CONFIG.services.eyebrow}
            </StickerBadge>
            <h2 className="font-display text-[clamp(3rem,8vw,6.2rem)] uppercase leading-[0.88] text-paper">
              <RevealText>{SITE_CONFIG.services.headline}</RevealText>
            </h2>
          </div>
          <p className="max-w-md text-base text-muted sm:text-lg">
            {SITE_CONFIG.services.subcopy}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {SITE_CONFIG.services.items.map((service, i) => {
            const theme = CARD_STYLE[service.accent];

            return (
              <motion.article
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.52,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between border-[3px] p-6 transition-transform duration-200 hover:rotate-0 hover:-translate-y-2 sm:p-8 ${theme.wrap} ${
                  reducedMotion ? "" : service.tiltClass
                }`}
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <span
                      className={`inline-block border-2 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${theme.badge}`}
                    >
                      {service.badge}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tabular-nums opacity-70">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-5xl uppercase leading-[0.88] sm:text-6xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm font-medium leading-relaxed sm:text-base">
                    {service.tagline}
                  </p>

                  <ul className="mt-6 space-y-3 border-t-2 border-ink/25 pt-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm font-medium">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center ${theme.checkBg}`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <MagneticButton
                    burstOnClick
                    cursorLabel="GO"
                    strength={0.18}
                    onClick={() => onSelectAudience(service.id)}
                    className={`flex w-full items-center justify-center gap-2 rounded-full border-2 px-5 py-3.5 font-display text-xl uppercase tracking-wide transition-colors ${theme.cta}`}
                  >
                    {service.ctaLabel}
                    <ArrowUpRight className="h-5 w-5" />
                  </MagneticButton>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
