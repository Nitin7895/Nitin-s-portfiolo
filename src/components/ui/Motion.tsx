"use client";

import { useRef } from "react";
import {  m, useMotionValue, useSpring } from "framer-motion";

/** Fade and rise on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 24,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -4% 0px" }}
      transition={{ delay, duration: 0.7 }}
    >
      {children}
    </m.div>
  );
}

/** Masked line-by-line headline reveal. */
export function MaskLines({
  lines,
  className,
  start = true,
  delay = 0,
  inView = false,
  duration = 1.2,
}: {
  lines: string[];
  className?: string;
  start?: boolean;
  delay?: number;
  inView?: boolean;
  duration?: number;
}) {
  const anim = inView
    ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-10% 0px" } }
    : { animate: start ? { y: "0%" } : { y: "110%" } };
  return (
    <span className={className} style={{ display: "block" }}>
      {lines.map((l, i) => (
        <span key={i} style={{ display: "block", overflow: "hidden", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
          <m.span
            style={{ display: "block" }}
            initial={{ y: "110%" }}
            {...anim}
            transition={{ delay: delay + i * 0.1, duration }}
          >
            {l}
          </m.span>
        </span>
      ))}
    </span>
  );
}

/** Pulls toward the pointer. No-op on touch. */
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  return (
    <m.div
      ref={ref}
      className={className}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

/** Card whose spotlight follows the cursor (reads --mx / --my in CSS). */
export function Spot({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}) {
  return (
    <Tag
      className={`card ${className ?? ""}`}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </Tag>
  );
}
