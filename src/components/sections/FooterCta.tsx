"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";

interface FooterCtaProps {
  onOpenGetClipped: () => void;
}

export function FooterCta({ onOpenGetClipped }: FooterCtaProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative overflow-x-clip bg-ink">
      {/* Loud acid-lime Final CTA block */}
      <div className="border-b-[3px] border-ink bg-acid px-4 py-20 text-ink sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <StickerBadge variant="pink" rotate="-rotate-2" className="mb-5">
              {SITE_CONFIG.finalCta.badge}
            </StickerBadge>
            <h2 className="font-display text-[clamp(3rem,6.4vw,6.2rem)] uppercase leading-[0.86] text-ink">
              <RevealText>{SITE_CONFIG.finalCta.headline}</RevealText>
            </h2>
            <p className="mt-4 max-w-xl text-base font-medium text-ink/85 sm:text-xl">
              {SITE_CONFIG.finalCta.subcopy}
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row">
            <MagneticButton
              burstOnClick
              cursorLabel="CLIP"
              onClick={onOpenGetClipped}
              className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-[3px] border-ink bg-ink px-6 py-4 font-display text-2xl uppercase tracking-wide text-acid shadow-brutal-sm-pink transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-7"
            >
              {SITE_CONFIG.finalCta.primaryCta}
              <ArrowUpRight className="h-6 w-6 shrink-0" />
            </MagneticButton>

            <MagneticButton
              burstOnClick
              cursorLabel="JOIN"
              onClick={() => scrollTo("#join-clipper")}
              className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border-[3px] border-ink bg-paper px-6 py-4 font-display text-2xl uppercase tracking-wide text-ink shadow-brutal-sm-ink transition-transform hover:-translate-y-0.5 sm:w-auto sm:px-7"
            >
              {SITE_CONFIG.finalCta.secondaryCta}
              <ArrowDownRight className="h-6 w-6 shrink-0" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Links row */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="font-display text-3xl uppercase text-paper">
            {SITE_CONFIG.brand.name}
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            {SITE_CONFIG.brand.tagline}
          </p>
          <a
            href={`mailto:${SITE_CONFIG.brand.email}`}
            className="mt-4 inline-flex items-center gap-2 border-2 border-line px-3 py-1.5 font-mono text-xs text-acid hover:border-acid"
          >
            <Mail className="h-3.5 w-3.5" />
            {SITE_CONFIG.brand.email}
          </a>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            Navigate
          </h3>
          <ul className="space-y-2">
            {SITE_CONFIG.links.nav.map((item) => (
              <li key={item.href}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className="font-mono text-xs uppercase tracking-wider text-paper/85 hover:text-acid"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            Socials
          </h3>
          <ul className="space-y-2">
            {SITE_CONFIG.links.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="font-mono text-xs uppercase tracking-wider text-paper/85 hover:text-pink"
                >
                  {s.label}{" "}
                  <span className="text-muted">— {s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            Info
          </h3>
          <p className="font-mono text-xs uppercase text-paper/75">
            {SITE_CONFIG.brand.location}
          </p>
          <ul className="mt-3 space-y-2">
            {SITE_CONFIG.links.legal.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-mono text-xs uppercase tracking-wider text-muted hover:text-paper"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[11px] uppercase text-muted">
            © {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.name}
          </p>
        </div>
      </div>

      {/* Giant edge-to-edge agency wordmark */}
      <div
        className="w-full overflow-hidden border-t-[3px] border-line bg-ink px-2 pt-5 pb-5 sm:px-4 sm:pt-6 sm:pb-6"
        aria-hidden="true"
      >
        <div className="select-none text-center font-display text-[23.5vw] uppercase leading-[0.88] tracking-[-0.03em] text-paper">
          {SITE_CONFIG.brand.name}
        </div>
      </div>
    </footer>
  );
}
