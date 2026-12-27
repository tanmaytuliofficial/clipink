"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { SITE_CONFIG, type AudienceKey } from "@/config/site";
import { RevealText } from "@/components/ui/RevealText";
import { StickerBadge } from "@/components/ui/StickerBadge";
import { LazyReel } from "@/components/ui/LazyReel";

type FilterOption = "all" | AudienceKey;

const FILTERS: Array<{ value: FilterOption; label: string }> = [
  { value: "all", label: "All Clips" },
  { value: "creators", label: "Creators" },
  { value: "podcasters", label: "Podcasters" },
  { value: "brands", label: "Brands" },
];

export function ClipShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState<FilterOption>("all");

  const visibleClips = useMemo(() => {
    if (filter === "all") return SITE_CONFIG.showcase.clips;
    return SITE_CONFIG.showcase.clips.filter((c) => c.category === filter);
  }, [filter]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
    setDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setDragging(false);
    trackRef.current?.releasePointerCapture?.(e.pointerId);
  };

  const scrollByCard = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const delta = Math.max(260, track.clientWidth * 0.42) * dir;
    track.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      id="showcase"
      className="relative overflow-x-clip border-b-[3px] border-line bg-ink py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <StickerBadge variant="acid" rotate="-rotate-1" className="mb-4">
              {SITE_CONFIG.showcase.eyebrow}
            </StickerBadge>
            <h2 className="font-display text-[clamp(3rem,8vw,6.2rem)] uppercase leading-[0.88] text-paper">
              <RevealText>{SITE_CONFIG.showcase.headline}</RevealText>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
              {SITE_CONFIG.showcase.subcopy}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden items-center gap-1.5 border-2 border-line bg-surface px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-paper sm:inline-flex">
              <MoveHorizontal className="h-4 w-4 text-acid" />
              {SITE_CONFIG.showcase.dragHint}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll clips left"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper bg-surface text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll clips right"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper bg-surface text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setFilter(opt.value);
                if (trackRef.current) trackRef.current.scrollLeft = 0;
              }}
              aria-pressed={filter === opt.value}
              className={`rounded-full border-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                filter === opt.value
                  ? "border-ink bg-pink text-ink shadow-brutal-sm-acid"
                  : "border-line bg-surface text-paper hover:border-paper"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal draggable track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        data-cursor="DRAG"
        tabIndex={0}
        aria-label="Draggable horizontal clip showcase"
        className={`no-scrollbar flex gap-5 overflow-x-auto px-4 pb-6 pt-2 sm:gap-6 sm:px-6 lg:px-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {visibleClips.map((clip, i) => (
          <div
            key={clip.id}
            className={`w-[248px] shrink-0 transition-transform duration-200 hover:-translate-y-2 hover:rotate-0 sm:w-[276px] lg:w-[292px] ${
              i % 2 === 0 ? "-rotate-1" : "rotate-1"
            }`}
          >
            <LazyReel
              clip={clip}
              className={
                clip.accent === "acid"
                  ? "shadow-brutal-pink"
                  : clip.accent === "pink"
                  ? "shadow-brutal-acid"
                  : "shadow-brutal-paper"
              }
            />
          </div>
        ))}
        {/* Trailing spacer so last card shadow never clips */}
        <div className="w-4 shrink-0" aria-hidden="true" />
      </div>
    </section>
  );
}
