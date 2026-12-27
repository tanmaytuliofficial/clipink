"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

interface ScrollContextValue {
  scrollTo: (target: string) => void;
  setScrollLocked: (locked: boolean) => void;
  reducedMotion: boolean;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  setScrollLocked: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const lockedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    if (lockedRef.current) {
      lenis.stop();
    }

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = useCallback((target: string) => {
    if (target.startsWith("#")) {
      const el = document.querySelector<HTMLElement>(target);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -72, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
  }, []);

  const setScrollLocked = useCallback((locked: boolean) => {
    lockedRef.current = locked;
    if (locked) {
      document.documentElement.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.documentElement.style.overflow = "";
      lenisRef.current?.start();
      // Refresh ScrollTrigger positions once layout settles after loader/modal
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, []);

  const value = useMemo(
    () => ({ scrollTo, setScrollLocked, reducedMotion }),
    [scrollTo, setScrollLocked, reducedMotion]
  );

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
    </MotionConfig>
  );
}
