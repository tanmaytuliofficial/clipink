"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Scissors, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface NavbarProps {
  onOpenGetClipped: () => void;
}

export function Navbar({ onOpenGetClipped }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    scrollTo(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-line bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid"
          data-cursor="HOME"
        >
          <span className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-acid text-ink shadow-brutal-sm-pink transition-transform group-hover:-rotate-6">
            <Scissors className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-3xl uppercase leading-none tracking-wide text-paper">
            {SITE_CONFIG.brand.name}
          </span>
        </a>

        {/* Desktop links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {SITE_CONFIG.links.nav.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="rounded-full px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-paper/80 transition-colors hover:bg-acid hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <MagneticButton
              burstOnClick
              cursorLabel="CLIP"
              onClick={onOpenGetClipped}
              className="rounded-full border-2 border-ink bg-acid px-5 py-2 font-display text-lg uppercase leading-none tracking-wide text-ink shadow-brutal-sm-pink transition-transform hover:-translate-y-0.5"
            >
              {SITE_CONFIG.hero.primaryCta}
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-paper bg-surface text-paper transition-colors hover:border-acid hover:text-acid lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t-[3px] border-line bg-surface lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              {SITE_CONFIG.links.nav.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="rounded-full border-2 border-transparent px-4 py-3 text-left font-display text-2xl uppercase tracking-wide text-paper hover:border-ink hover:bg-acid hover:text-ink"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenGetClipped();
                  }}
                  className="rounded-full border-2 border-ink bg-acid px-4 py-3 font-display text-xl uppercase text-ink shadow-brutal-sm-pink"
                >
                  {SITE_CONFIG.hero.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick("#join-clipper")}
                  className="rounded-full border-2 border-paper bg-ink px-4 py-3 font-display text-xl uppercase text-paper"
                >
                  {SITE_CONFIG.hero.secondaryCta}
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
