"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Zap } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function JoinClipper() {
  const { reducedMotion } = useSmoothScroll();
  const cfg = SITE_CONFIG.joinClipper;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<string>(cfg.form.platforms[0]);
  const [handle, setHandle] = useState("");
  const [niche, setNiche] = useState<string>(cfg.form.niches[0]);
  const [sampleLink, setSampleLink] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !email.includes("@")) {
      setError("Add your name and a valid email address.");
      return;
    }
    if (!handle.trim()) {
      setError("Drop your main editing handle or username.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = SITE_CONFIG.forms.clipperApplicationEndpoint;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            platform,
            handle,
            niche,
            sampleLink,
          }),
        });
        if (!res.ok) throw new Error("Submission failed");
      } else {
        await new Promise((r) => setTimeout(r, 320));
      }
      setSubmitted(true);
    } catch {
      setError("Unable to submit right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="join-clipper"
      className="relative border-b-[3px] border-line bg-ink px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left perks column */}
        <div className="lg:col-span-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <StickerBadge variant="pink" rotate="-rotate-2">
              {cfg.eyebrow}
            </StickerBadge>
            <StickerBadge variant="acid" rotate="rotate-2">
              <Zap className="h-3.5 w-3.5" />
              {cfg.badge}
            </StickerBadge>
          </div>

          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] uppercase leading-[0.88] text-paper">
            <RevealText>{cfg.headline}</RevealText>
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
            {cfg.subcopy}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {cfg.perks.map((perk, idx) => (
              <motion.div
                key={perk.title}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="border-[3px] border-line bg-surface p-5 transition-colors hover:border-acid"
              >
                <div className="mb-2 font-mono text-xs font-bold text-acid">
                  0{idx + 1}
                </div>
                <h3 className="font-display text-2xl uppercase leading-none text-paper">
                  {perk.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">
                  {perk.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right application form */}
        <div className="lg:col-span-6">
          <div className="border-[3px] border-paper bg-surface p-6 shadow-brutal-acid sm:p-8">
            <h3 className="font-display text-3xl uppercase leading-none text-paper sm:text-4xl">
              {cfg.form.title}
            </h3>

            {submitted ? (
              <div className="mt-6 border-[3px] border-acid bg-ink p-6 text-center">
                <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-acid" />
                <h4 className="font-display text-3xl uppercase text-acid">
                  {cfg.form.successTitle}
                </h4>
                <p className="mt-2 text-sm text-paper/85">
                  {cfg.form.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setHandle("");
                    setSampleLink("");
                  }}
                  className="mt-5 rounded-full border-2 border-paper bg-paper px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {!SITE_CONFIG.forms.clipperApplicationEndpoint && (
                  <div className="border-2 border-pink/70 bg-pink/10 px-3 py-2 font-mono text-[11px] leading-snug text-paper">
                    {cfg.form.demoNotice}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Kim"
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Main Platform
                    </span>
                    <select
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-acid focus:outline-none"
                    >
                      {cfg.form.platforms.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Handle / Username *
                    </span>
                    <input
                      type="text"
                      required
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@yourhandle"
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Best Niche
                    </span>
                    <select
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper focus:border-acid focus:outline-none"
                    >
                      {cfg.form.niches.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-muted">
                      Sample Clip Link
                    </span>
                    <input
                      type="url"
                      value={sampleLink}
                      onChange={(e) => setSampleLink(e.target.value)}
                      placeholder="https://tiktok.com/..."
                      className="w-full border-2 border-line bg-ink px-3 py-2.5 text-sm text-paper placeholder:text-muted/60 focus:border-acid focus:outline-none"
                    />
                  </label>
                </div>

                {error && (
                  <p className="border-2 border-pink bg-pink/15 px-3 py-2 font-mono text-xs text-paper">
                    {error}
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  disabled={submitting}
                  burstOnClick
                  cursorLabel="APPLY"
                  strength={0.14}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-ink bg-pink px-6 py-4 font-display text-2xl uppercase tracking-wide text-ink shadow-brutal-sm-acid transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : cfg.form.submitLabel}
                  <ArrowUpRight className="h-5 w-5" />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
