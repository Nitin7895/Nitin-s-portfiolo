"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "../../../content/projects";
import { work } from "../../../content/site";

function Spread({ project: p, flip }: { project: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const s = p.stat;
  const from = s.type === "compare" ? s.before : 0;
  const to = s.type === "compare" ? s.after : s.type === "count" ? parseInt(s.value, 10) : s.percent;
  const suffix = s.type === "count" ? s.value.replace(/\d/g, "") : s.type === "reduce" ? "%" : "";
  const [n, setN] = useState(from);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      const r = ref.current!.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts counting as the spread arrives and finishes while it is pinned.
      const q = still ? 1 : Math.min(1, Math.max(0, (vh * 0.4 - r.top) / (vh * 0.4 + Math.max(1, r.height - vh) * 0.7)));
      setN(Math.round(from + (to - from) * q));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [from, to]);

  const ticks = s.type === "reduce" ? 10 : to;
  const lit = s.type === "reduce" ? Math.round(n / 10) : n;

  return (
    <article ref={ref} className={`spread ${flip ? "flip" : ""}`} aria-labelledby={`${p.slug}-h`}>
      <div className="stick">
        <div className="figure">
          <p className="small">{s.heading}</p>
          <p className="count">
            <span aria-hidden>
              {n}
              {suffix && <sup>{suffix}</sup>}
            </span>
            <span className="sr-only">{s.unit}</span>
          </p>
          <div className="ticks" aria-hidden>
            {Array.from({ length: ticks }, (_, i) => (
              <i key={i} className={i < from ? "was" : i < lit ? "new" : ""} />
            ))}
          </div>
          <p className="small">{s.unit}</p>
        </div>

        <div className="story">
          <p className="small">
            No. {p.n} · {p.withheld ? "Client name withheld" : p.kind}
          </p>
          <h3 id={`${p.slug}-h`} className="display">
            {p.headline[0]} <em>{p.headline[1]}</em>
            {p.headline[2] === "." ? "." : ` ${p.headline[2]}`}
          </h3>
          <p className="soft">{p.approach ?? p.built}</p>
          <p className="small">{p.stack.join(", ")}</p>
          <Link href={`/work/${p.slug}`} className="a">
            Read the case study
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Spreads() {
  return (
    <section id="work" aria-labelledby="work-h">
      <div className="sec sec-tight">
        <h2 id="work-h" className="display h-lg sec-title">
          {work.title}
        </h2>
        <p className="soft">{work.intro}</p>
      </div>
      {projects.map((p, i) => (
        <Spread key={p.slug} project={p} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
