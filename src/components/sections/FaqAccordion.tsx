"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(
    SITE_CONFIG.faq.items[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      className="relative border-b-[3px] border-line bg-surface px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1040px]">
        <div className="mb-12 text-center">
          <StickerBadge variant="paper" rotate="-rotate-2" className="mb-4">
            {SITE_CONFIG.faq.eyebrow}
          </StickerBadge>
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] uppercase leading-[0.88] text-paper">
            <RevealText>{SITE_CONFIG.faq.headline}</RevealText>
          </h2>
        </div>

        <div className="space-y-4">
          {SITE_CONFIG.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-btn`;

            return (
              <div
                key={item.id}
                className={`border-[3px] transition-colors ${
                  isOpen
                    ? "border-acid bg-ink shadow-brutal-sm-acid"
                    : "border-paper bg-ink hover:border-pink"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acid focus-visible:ring-inset"
                  >
                    <span className="flex items-baseline gap-3 sm:gap-4">
                      <span className="font-mono text-xs font-bold text-acid tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-2xl uppercase leading-tight text-paper sm:text-3xl">
                        {item.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink ${
                        isOpen ? "bg-acid text-ink" : "bg-paper text-ink"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-5 w-5 stroke-[3]" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t-2 border-line px-5 pb-6 pt-4 text-sm leading-relaxed text-paper/85 sm:pl-14 sm:pr-8 sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
