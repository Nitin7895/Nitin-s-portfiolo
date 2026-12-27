"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hero, site } from "../../../content/site";
import { getProject } from "../../../content/projects";
import { useIST } from "@/lib/useIST";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function TheLine() {
  const project = getProject("dental-booking")!;
  const stat = project.stat as { before: number; after: number };
  const root = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const spread = useRef<HTMLElement>(null);
  const rule = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [count, setCount] = useState(stat.before);
  const time = useIST();

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let len = 0;
    let startY = 0;
    let endY = 0;
    let across = 0; // the first horizontal run, visible on arrival
    let raf = 0;

    const draw = () => {
      const s = spread.current!.getBoundingClientRect();
      const q = still ? 1 : clamp(-s.top / Math.max(1, s.height - window.innerHeight));
      // Down the margin the tip tracks the scroll; the last run finishes while the spread is pinned.
      const reach = window.scrollY + window.innerHeight * 0.85;
      const base = Math.min(len, across + Math.max(0, reach - startY));
      const shown = base + (len - base) * clamp((q - 0.45) / 0.45);
      path.current!.style.strokeDashoffset = String(Math.max(0, len - shown));
      setCount(Math.round(stat.before + (stat.after - stat.before) * clamp(q * 1.25)));
    };

    // Route: from the dot of the "i", out to the right margin, down, then back along the rule.
    const measure = () => {
      const box = root.current!.getBoundingClientRect();
      const d = dot.current!.getBoundingClientRect();
      const x = d.left + d.width / 2 - box.left;
      const y = d.top + d.height / 2 - box.top;
      const margin = box.width - Math.max(10, Math.min(36, box.width * 0.025));
      const r = rule.current!;
      // offsetTop ignores the sticky offset, so the route is stable while scrolling
      const ruleY = spread.current!.offsetTop + spread.current!.offsetHeight - window.innerHeight + r.offsetTop;
      const c = 28;
      path.current!.setAttribute(
        "d",
        `M ${x} ${y} H ${margin - c} Q ${margin} ${y} ${margin} ${y + c} V ${ruleY - c} Q ${margin} ${ruleY} ${margin - c} ${ruleY} H ${r.offsetLeft}`
      );
      len = path.current!.getTotalLength();
      path.current!.style.strokeDasharray = String(len);
      startY = box.top + window.scrollY + y;
      endY = box.top + window.scrollY + ruleY;
      across = margin - x;
      draw();
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    measure();
    document.fonts.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(root.current!);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [stat.before, stat.after]);

  return (
    <main id="main" ref={root} className="lp">
      <svg className="lp-line" aria-hidden>
        <path ref={path} fill="none" />
      </svg>

      <section className="lp-hero">
        <header className="lp-mast">
          <span>{site.role}</span>
          <span className="lp-hide">
            Gurgaon, {time || "--:--"} IST
          </span>
          <a href={`mailto:${site.email}`}>Let&apos;s talk</a>
        </header>

        <h1 className="lp-name" aria-label={site.name}>
          <span aria-hidden>
            Nit
            <span className="lp-i">
              ı<span ref={dot} className="lp-dot" />
            </span>
            n
          </span>
          <span aria-hidden className="lp-second">
            Mishra
          </span>
        </h1>

        <div className="lp-foot">
          <p className="lp-lede">
            I build the things that turn a <em>message</em> into a <em>booking</em>.
          </p>
          <ol className="lp-index">
            {hero.cycle.map((c, i) => (
              <li key={c}>
                <span>{["i", "ii", "iii", "iv"][i]}</span>
                {c}
              </li>
            ))}
          </ol>
          <div className="lp-act">
            <a href="#spread">See what I&apos;ve built</a>
            <a href={`mailto:${site.email}`}>Let&apos;s talk</a>
            <p>{hero.trust}</p>
          </div>
        </div>
      </section>

      <section id="spread" ref={spread} className="lp-spread" aria-labelledby="spread-h">
        <div className="lp-stick">
          <div className="lp-figure">
            <p className="lp-small">Bookings per month</p>
            <p className="lp-count" aria-label={`From ${stat.before} to ${stat.after}`}>
              <span aria-hidden>{count}</span>
            </p>
            <div className="lp-ticks" aria-hidden>
              {Array.from({ length: stat.after }, (_, i) => (
                <i key={i} className={i < stat.before ? "was" : i < count ? "new" : ""} />
              ))}
            </div>
          </div>

          <article className="lp-story">
            <p className="lp-small">No. {project.n} · Client name withheld</p>
            <h2 id="spread-h">
              A dental clinic&apos;s bookings, <em>from four to nineteen</em> a month.
            </h2>
            <p className="lp-body">{project.built}</p>
            <p className="lp-stack">{project.stack.join("  /  ")}</p>
            <Link href={`/work/${project.slug}`}>Read the case study</Link>
          </article>

          <div ref={rule} className="lp-rule" />
        </div>
      </section>

      <p className="lp-end">End of preview. The other sections would follow here.</p>
    </main>
  );
}
