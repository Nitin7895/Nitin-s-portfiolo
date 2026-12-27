"use client";

import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * One hairline through the whole page: it leaves the dot of the "i" ([data-line-start]),
 * runs down the right margin and ends as the underline of the contact field ([data-line-end]).
 */
export default function Line() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = svg.current!.parentElement!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let len = 0;
    let across = 0;
    let back = 0;
    let startY = 0;
    let endY = 0;
    let raf = 0;
    // On arrival the line draws itself out of the dot.
    let intro = still ? 1 : 0;
    let introRaf = 0;
    const t0 = performance.now();

    const draw = () => {
      if (!len) return;
      const vh = window.innerHeight;
      const down = Math.min(len - back - across, Math.max(0, window.scrollY + vh * 0.85 - startY));
      const last = back * clamp((window.scrollY + vh - endY - vh * 0.05) / (vh * 0.2));
      const atBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      const shown = still || atBottom ? len : across + down + last;
      path.current!.style.strokeDashoffset = String(Math.max(0, len - shown * intro));
    };

    const measure = () => {
      const start = root.querySelector("[data-line-start]");
      const end = root.querySelector("[data-line-end]");
      if (!start) return;
      const box = root.getBoundingClientRect();
      const d = start.getBoundingClientRect();
      const x = d.left + d.width / 2 - box.left;
      const y = d.top + d.height / 2 - box.top;
      const margin = box.width - Math.max(10, Math.min(36, box.width * 0.025));
      const c = 28;
      let route = `M ${x} ${y} H ${margin - c} Q ${margin} ${y} ${margin} ${y + c}`;
      let ey = box.height;
      let ex = margin;
      if (end) {
        const e = end.getBoundingClientRect();
        ey = e.bottom - box.top;
        ex = e.left - box.left;
        route += ` V ${ey - c} Q ${margin} ${ey} ${margin - c} ${ey} H ${ex}`;
      } else {
        route += ` V ${ey}`;
      }
      path.current!.setAttribute("d", route);
      len = path.current!.getTotalLength();
      path.current!.style.strokeDasharray = String(len);
      across = margin - x;
      back = margin - ex;
      startY = box.top + window.scrollY + y;
      endY = box.top + window.scrollY + ey;
      draw();
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    const play = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0 - 1100) / 1500));
      intro = 1 - Math.pow(1 - t, 3);
      draw();
      if (t < 1) introRaf = requestAnimationFrame(play);
    };
    measure();
    if (!still) introRaf = requestAnimationFrame(play);
    document.fonts.ready.then(measure);
    // The letters move as they arrive, so measure again when they settle.
    root.addEventListener("animationend", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      cancelAnimationFrame(introRaf);
      root.removeEventListener("animationend", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg ref={svg} className="line-svg" aria-hidden>
      <path ref={path} fill="none" />
    </svg>
  );
}
