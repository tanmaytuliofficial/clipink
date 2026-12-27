import React from "react";

type Variant = "acid" | "pink" | "paper" | "ink";

const VARIANT_CLASSES: Record<Variant, string> = {
  acid: "bg-acid text-ink border-ink shadow-brutal-sm-ink",
  pink: "bg-pink text-ink border-ink shadow-brutal-sm-ink",
  paper: "bg-paper text-ink border-ink shadow-brutal-sm-ink",
  ink: "bg-ink text-paper border-paper shadow-brutal-sm-acid",
};

export function StickerBadge({
  children,
  variant = "acid",
  rotate = "-rotate-2",
  className = "",
}: {
  children: React.ReactNode;
  variant?: Variant;
  rotate?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap ${VARIANT_CLASSES[variant]} ${rotate} ${className}`}
    >
      {children}
    </span>
  );
}
