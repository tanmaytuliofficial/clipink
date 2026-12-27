"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Scissors } from "lucide-react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, { stiffness: 780, damping: 40, mass: 0.22 });
  const cursorY = useSpring(mouseY, { stiffness: 780, damping: 40, mass: 0.22 });

  useEffect(() => {
    const fineMq = window.matchMedia("(pointer: fine)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      const active = fineMq.matches && !reduceMq.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    sync();
    fineMq.addEventListener("change", sync);
    reduceMq.addEventListener("change", sync);

    return () => {
      fineMq.removeEventListener("change", sync);
      reduceMq.removeEventListener("change", sync);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let activeLabeledEl: Element | null = null;

    const syncTarget = (target: Element | null) => {
      if (!target) {
        activeLabeledEl = null;
        setLabel(null);
        setHovering(false);
        return;
      }

      const labeled = target.closest<HTMLElement>("[data-cursor]");
      if (labeled?.dataset.cursor) {
        activeLabeledEl = labeled;
        setLabel(labeled.dataset.cursor);
        setHovering(true);
        return;
      }

      activeLabeledEl = null;
      setLabel(null);
      const interactive = target.closest(
        'a, button, input[type="range"], summary, [role="button"]'
      );
      setHovering(Boolean(interactive));
    };

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      syncTarget(e.target as Element | null);
    };

    const refreshFromPoint = () => {
      const x = mouseX.get();
      const y = mouseY.get();
      if (x < 0 || y < 0) return;
      syncTarget(document.elementFromPoint(x, y));
    };

    const observer = new MutationObserver(() => {
      if (activeLabeledEl && !activeLabeledEl.isConnected) {
        refreshFromPoint();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const onDown = () => setPressed(true);
    const onUp = () => {
      setPressed(false);
      window.setTimeout(refreshFromPoint, 60);
    };
    const onScroll = () => refreshFromPoint();
    const onLeave = () => {
      activeLabeledEl = null;
      setVisible(false);
      setLabel(null);
      setHovering(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const bladeColor = hovering ? "#FF2E93" : "#CCFF00";
  const bladeAngle = pressed ? -2 : hovering ? 14 : 8;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0"
      >
        {label ? (
          <motion.div
            initial={{ scale: 0.88 }}
            animate={{ scale: pressed ? 0.9 : 1 }}
            transition={{ type: "spring", stiffness: 520, damping: 28 }}
            className="inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border-2 border-ink bg-acid px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink shadow-brutal-sm-ink"
          >
            <Scissors className="h-3.5 w-3.5 stroke-[2.6]" />
            {label}
          </motion.div>
        ) : (
          <motion.div
            animate={{
              scale: pressed ? 0.92 : hovering ? 1.15 : 1,
            }}
            transition={{ type: "spring", stiffness: 460, damping: 24 }}
            className="-ml-[7px] -mt-[7px]"
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                filter: "drop-shadow(1.5px 1.5px 0px #0A0A0A)",
                transform: "rotate(-135deg)",
                transformOrigin: "center",
              }}
            >
              {/* Top blade + handle (pivots around screw at 18,18) */}
              <motion.g
                animate={{ rotate: -bladeAngle }}
                transition={{ type: "spring", stiffness: 620, damping: 22 }}
                style={{ transformOrigin: "18px 18px" }}
              >
                <path
                  d="M12.2 15.6L32.8 14.2C33.4 14.15 33.6 15.2 32.8 15.7L18 19.2L12.2 17.6V15.6Z"
                  fill={bladeColor}
                  stroke="#0A0A0A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle
                  cx="8.5"
                  cy="12.6"
                  r="4.4"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="4.2"
                />
                <circle
                  cx="8.5"
                  cy="12.6"
                  r="4.4"
                  fill="none"
                  stroke={bladeColor}
                  strokeWidth="2.4"
                />
              </motion.g>

              {/* Bottom blade + handle (pivots around screw at 18,18) */}
              <motion.g
                animate={{ rotate: bladeAngle }}
                transition={{ type: "spring", stiffness: 620, damping: 22 }}
                style={{ transformOrigin: "18px 18px" }}
              >
                <path
                  d="M12.2 20.4L32.8 21.8C33.4 21.85 33.6 20.8 32.8 20.3L18 16.8L12.2 18.4V20.4Z"
                  fill={bladeColor}
                  stroke="#0A0A0A"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle
                  cx="8.5"
                  cy="23.4"
                  r="4.4"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="4.2"
                />
                <circle
                  cx="8.5"
                  cy="23.4"
                  r="4.4"
                  fill="none"
                  stroke={bladeColor}
                  strokeWidth="2.4"
                />
              </motion.g>

              {/* Pivot rivet screw */}
              <circle
                cx="18"
                cy="18"
                r="2.2"
                fill="#F4F2EA"
                stroke="#0A0A0A"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
