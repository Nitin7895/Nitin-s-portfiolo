"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { MotionConfig, AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import Preloader from "./Preloader";
import Cursor from "./Cursor";

const ToastCtx = createContext<(msg: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    // Smooth scroll is loaded after first paint so it never blocks LCP.
    const start = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ duration: 1.15, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Anchor links go through Lenis so the sticky-nav offset stays smooth.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute("href")!;
        if (id.length < 2) return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.6 });
      };
      document.addEventListener("click", onClick);
      cleanup = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };
    // Start on first interaction (or after 5s) so it never competes with page load.
    const evs = ["pointermove", "scroll", "keydown", "touchstart"] as const;
    const go = () => {
      evs.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      void start();
    };
    evs.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const timer = setTimeout(go, 5000);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1], duration: 1 }}>
      <ToastCtx.Provider value={show}>
        <Preloader />
        <Cursor />
        {children}
        <div aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[250] -translate-x-1/2">
          <AnimatePresence>
            {toast && (
              <m.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="rounded-full border border-line bg-bg2 px-5 py-3 text-sm text-fg shadow-2xl"
              >
                {toast}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </ToastCtx.Provider>
    </MotionConfig>
    </LazyMotion>
  );
}
