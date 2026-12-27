"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEmojiBurst } from "@/components/ui/EmojiBurst";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  strength?: number;
  burstOnClick?: boolean;
  cursorLabel?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  type = "button",
  disabled = false,
  strength = 0.28,
  burstOnClick = false,
  cursorLabel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const { triggerBurst } = useEmojiBurst();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.4 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || e.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    if (burstOnClick && !disabled) {
      if (e.clientX === 0 && e.clientY === 0 && ref.current) {
        const rect = ref.current.getBoundingClientRect();
        triggerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      } else {
        triggerBurst(e.clientX, e.clientY);
      }
    }
    onClick?.(e);
  };

  const baseClass =
    "rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acid focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={handleClick}
          data-cursor={cursorLabel}
          aria-label={ariaLabel}
          className={`${baseClass} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={handleClick}
          data-cursor={cursorLabel}
          aria-label={ariaLabel}
          className={`${baseClass} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
