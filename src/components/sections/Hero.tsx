"use client";

import { useEffect, useRef, useState } from "react";
import { hero, site } from "../../../content/site";
import { MaskLines, Magnetic } from "@/components/ui/Motion";
import {  m } from "framer-motion";
import { useIST } from "@/lib/useIST";
import { firstVisit } from "@/components/shell/Preloader";

export default function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const time = useIST();
  // Wait for the initials preloader only on a first visit. Repeat visits start at once.
  const [d] = useState(() => (typeof window !== "undefined" && firstVisit() ? 0.6 : 0));

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % hero.cycle.length), 2600);
    return () => clearInterval(id);
  }, []);

  // Soft light that follows the cursor
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${e.clientX - r.left}px`);
        el.style.setProperty("--ly", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32">
      {/* living background: grid + mesh + cursor light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.55]"
          style={{
            backgroundImage:
              "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 45%, #000 20%, transparent 75%)",
          }}
        />
        <m.div
          className="absolute -left-1/4 top-0 h-[70vmax] w-[70vmax] rounded-full will-change-transform"
          style={{ background: "radial-gradient(circle, var(--glow), transparent 60%)" }}
          animate={{ x: [0, 120, -40, 0], y: [0, 60, 120, 0] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(420px circle at var(--lx, 70%) var(--ly, 30%), var(--glow), transparent 70%)",
          }}
        />
      </div>

      <div className="wrap relative">
        <div className="label mb-10 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-2">
            <span className="dot" aria-hidden />
            Gurgaon · <span className="min-w-[4.5ch]">{time || "--:--"}</span> IST
          </span>
          <span>{site.role}</span>
        </div>

        <h1 className="display h-xl max-w-[16ch]">
          <MaskLines lines={hero.lines} delay={d} duration={0.9} />
        </h1>

        <div className="grid12 mt-10 items-end gap-y-10">
          <m.p
            className="col-span-12 max-w-[34ch] text-xl text-muted md:col-span-6 md:text-2xl"
            initial={{ y: 14 }}
            animate={{ y: 0 }}
            transition={{ delay: d + 0.15, duration: 0.9 }}
          >
            {hero.sub}
          </m.p>

          <m.div
            className="col-span-12 flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.35 }}
          >
            <Magnetic>
              <a href={hero.primary.href} className="btn btn-primary">
                {hero.primary.label} <span aria-hidden>↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={hero.secondary.href} className="btn btn-ghost">
                {hero.secondary.label}
              </a>
            </Magnetic>
          </m.div>
        </div>

        {/* the four things: all always readable, one highlighted */}
        <m.ul
          aria-label="What I build"
          className="hair mt-14 grid grid-cols-2 gap-x-6 gap-y-3 pt-6 md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d + 0.45 }}
        >
          {hero.cycle.map((c, k) => (
            <li
              key={c}
              className={`flex items-baseline gap-3 text-sm transition-colors duration-700 md:text-base ${
                k === i ? "text-accent" : "text-muted"
              }`}
            >
              <span className="label !text-inherit">0{k + 1}</span>
              {c}
            </li>
          ))}
        </m.ul>

        <m.p
          className="label mt-8 !normal-case !tracking-[0.04em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: d + 0.55 }}
        >
          {hero.trust}
        </m.p>
      </div>
    </section>
  );
}
