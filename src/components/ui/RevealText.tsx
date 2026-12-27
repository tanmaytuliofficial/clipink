"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Masked upward text reveal.
 * IMPORTANT: Observes the UNCLIPPED outer wrapper (`ref`), NOT the translated inner
 * `motion.span`. Otherwise `overflow-hidden` clips the shifted child to zero visible area
 * and `whileInView` never triggers.
 */
export function RevealText({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: RevealTextProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const inView = useInView(wrapperRef, { once: true, amount: 0.05 });

  if (reducedMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const shouldShow = immediate || inView;

  return (
    <span ref={wrapperRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: "105%", opacity: 0.001 }}
        animate={
          shouldShow
            ? { y: "0%", opacity: 1 }
            : { y: "105%", opacity: 0.001 }
        }
        transition={{
          duration: 0.62,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
