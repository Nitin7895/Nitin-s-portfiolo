"use client";

import { useEffect } from "react";

/** Lenis, loaded on first interaction or shortly after load. Off for reduced motion. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.09, autoRaf: true, anchors: { offset: -64 } });
      destroy = () => lenis.destroy();
    };
    const events = ["pointermove", "scroll", "keydown", "touchstart"] as const;
    const go = () => {
      events.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      void start();
    };
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const timer = setTimeout(go, 1800);
    return () => {
      events.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      cancelled = true;
      destroy?.();
    };
  }, []);
  return null;
}
