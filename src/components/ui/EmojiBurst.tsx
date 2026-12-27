"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  emoji: string;
  scale: number;
}

const EMOJIS = ["✂️", "🔥", "⚡", "🎬", "💥", "📈"];

interface EmojiBurstContextValue {
  triggerBurst: (clientX: number, clientY: number) => void;
}

const EmojiBurstContext = createContext<EmojiBurstContextValue>({
  triggerBurst: () => {},
});

export function useEmojiBurst() {
  return useContext(EmojiBurstContext);
}

export function EmojiBurstProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { reducedMotion } = useSmoothScroll();
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const nextId = useRef(0);

  const triggerBurst = useCallback(
    (clientX: number, clientY: number) => {
      if (reducedMotion) return;

      const count = 10;
      const baseId = nextId.current;
      nextId.current += count;

      const created: BurstParticle[] = Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const distance = 68 + Math.random() * 88;
        return {
          id: baseId + i,
          x: clientX,
          y: clientY,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 24,
          rot: (Math.random() - 0.5) * 140,
          emoji: EMOJIS[i % EMOJIS.length],
          scale: 0.85 + Math.random() * 0.5,
        };
      });

      const idsToClear = new Set(created.map((p) => p.id));
      setParticles((prev) => [...prev, ...created]);

      window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !idsToClear.has(p.id)));
      }, 780);
    },
    [reducedMotion]
  );

  return (
    <EmojiBurstContext.Provider value={{ triggerBurst }}>
      {children}
      <div
        className="pointer-events-none fixed inset-0 z-[98] overflow-hidden"
        aria-hidden="true"
      >
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{
                x: p.x - 12,
                y: p.y - 12,
                scale: 0.3,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: p.x - 12 + p.dx,
                y: p.y - 12 + p.dy,
                scale: p.scale,
                opacity: 0,
                rotate: p.rot,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="fixed left-0 top-0 select-none text-2xl will-change-transform"
            >
              {p.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </EmojiBurstContext.Provider>
  );
}
