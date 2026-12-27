"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { projects } from "../../../content/projects";
import { work } from "../../../content/site";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

// Must match the media query for .work-* in globals.css
const PIN_QUERY = "(min-width: 1024px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    let io: IntersectionObserver | undefined;
    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add(PIN_QUERY, () => {
        const t = track.current!;
        const dist = () => Math.max(0, t.scrollWidth - document.documentElement.clientWidth);
        gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            anticipatePin: 1,
            scrub: true, // Lenis already smooths; extra scrub lag feels sticky
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      });
      revert = () => mm.revert();
    };
    if (root.current) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io?.disconnect();
            void init();
          }
        },
        { rootMargin: "1500px 0px" }
      );
      io.observe(root.current);
    }
    return () => {
      io?.disconnect();
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section id="work" ref={root} aria-labelledby="work-h" className="work-root relative">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 md:pb-10">
        <div>
          <p className="label mb-4">02 · Work</p>
          <h2 id="work-h" className="display h-lg">
            {work.title}
          </h2>
        </div>
        <div className="max-w-[34ch]">
          <p className="text-muted">{work.intro}</p>
          <div className="work-progress mt-5 h-px w-full bg-line" aria-hidden>
            <span ref={bar} className="block h-px origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>

      <div ref={track} className="work-track">
        {projects.map((p) => (
          <article key={p.slug} className="work-card card">
            <ProjectVisual project={p} className="work-visual" />
            <div className="flex flex-col justify-center">
              <p className="label">
                {p.n} · {p.kind}
              </p>
              <h3 className="display mt-4 text-[clamp(2.1rem,3.4vw,3.5rem)]">{p.name}</h3>
              {p.withheld && <p className="label mt-3 !text-accent">Client project (name withheld)</p>}
              <p className="mt-5 max-w-[44ch] text-muted">{p.built}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s} className="label rounded-full border border-line px-3 py-1">
                    {s}
                  </li>
                ))}
              </ul>
              <Link href={`/work/${p.slug}`} className="btn btn-ghost mt-8 w-full justify-center sm:w-fit" data-cursor>
                Open case study <span aria-hidden>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
