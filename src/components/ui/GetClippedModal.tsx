"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { SITE_CONFIG, type AudienceKey } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface GetClippedModalProps {
  open: boolean;
  defaultAudience: AudienceKey;
  onClose: () => void;
}

export function GetClippedModal({
  open,
  defaultAudience,
  onClose,
}: GetClippedModalProps) {
  const { setScrollLocked } = useSmoothScroll();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [audience, setAudience] = useState<AudienceKey>(defaultAudience);
  const [sourceLink, setSourceLink] = useState("");
  const [budget, setBudget] = useState(
    `${SITE_CONFIG.calculator.currencySymbol}${SITE_CONFIG.calculator.defaultBudget}`
  );
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [open, onClose, setScrollLocked]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Enter your name and a valid email so we can reply.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = SITE_CONFIG.forms.clientInquiryEndpoint;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            audience,
            sourceLink,
            budget,
            notes,
          }),
        });
        if (!res.ok) throw new Error("Failed to send brief");
      } else {
        await new Promise((r) => setTimeout(r, 320));
      }
      setSubmitted(true);
    } catch {
      setError("Could not submit right now. Check your endpoint or try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-clipped-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-ink/85 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto border-[3px] border-paper bg-surface p-6 text-paper shadow-brutal-acid md:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="mb-2 inline-block -rotate-2 border-2 border-ink bg-acid px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                  {SITE_CONFIG.getClippedModal.badge}
                </span>
                <h2
                  id="get-clipped-title"
                  className="font-display text-4xl uppercase leading-none md:text-5xl"
                >
                  {SITE_CONFIG.getClippedModal.title}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {SITE_CONFIG.getClippedModal.subcopy}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-paper bg-ink text-paper transition-colors hover:border-pink hover:bg-pink hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="border-[3px] border-acid bg-ink p-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-acid" />
                <h3 className="font-display text-3xl uppercase text-acid">
                  {SITE_CONFIG.getClippedModal.successTitle}
                </h3>
                <p className="mt-2 text-sm text-paper/85">
                  {SITE_CONFIG.getClippedModal.successBody}
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-5 rounded-full border-2 border-paper bg-paper px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-transform hover:-translate-y-0.5"
                >
                  Back to page
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {!SITE_CONFIG.forms.clientInquiryEndpoint && (
                  <div className="border-2 border-pink/70 bg-pink/10 px-3 py-2 font-mono text-[11px] leading-snug text-paper">
                    {SITE_CONFIG.getClippedModal.demoNotice}
                  </div>
                )}

                <div>
                  <span className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    I am a
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(["creators", "podcasters", "brands"] as AudienceKey[]).map(
                      (key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setAudience(key)}
                          className={`rounded-full border-2 px-2 py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                            audience === key
                              ? "border-acid bg-acid text-ink"
                              : "border-line bg-ink text-paper hover:border-paper"
                          }`}
                        >
                          {key === "creators"
                            ? "Creator"
                            : key === "podcasters"
                            ? "Podcaster"
                            : "Brand"}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Name *
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      required
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Email *
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      required
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Channel / Video Link
                    </span>
                    <input
                      type="url"
                      value={sourceLink}
                      onChange={(e) => setSourceLink(e.target.value)}
                      placeholder="https://youtube.com/..."
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Rough Budget
                    </span>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="$3,000"
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                    Notes
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Weekly pod episodes, launch campaign, style refs..."
                    className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="border-2 border-pink bg-pink/15 px-3 py-2 font-mono text-xs text-paper">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={submitting}
                    burstOnClick
                    cursorLabel="SEND"
                    className="flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-acid px-6 py-3.5 font-display text-2xl uppercase tracking-wide text-ink shadow-brutal-sm-pink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    {submitting
                      ? "Sending..."
                      : SITE_CONFIG.getClippedModal.submitLabel}
                    <ArrowUpRight className="h-5 w-5" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
