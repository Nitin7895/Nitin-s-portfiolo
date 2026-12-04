"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { projects } from "../../../content/projects";
import { work } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { T } from "@/components/ui/Todo";

export default function Work() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let revert: (() => void) | undefined;
    let cancelled = false;
    const section = pin.current?.parentElement;
    let io: IntersectionObserver | undefined;
    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      const dist = () => Math.max(0, t.scrollWidth - window.innerWidth);
      gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // parallax on the device mockups
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          y: -40,
          ease: "none",
          scrollTrigger: { trigger: pin.current, start: "top top", end: () => `+=${dist()}`, scrub: true },
        });
      });
    });
      revert = () => mm.revert();
    };
    // Load GSAP only when the section is within ~1.5 screens of the viewport.
    if (section) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            io?.disconnect();
            void init();
          }
        },
        { rootMargin: "1500px 0px" }
      );
      io.observe(section);
    }
    return () => {
      io?.disconnect();
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section id="work" aria-labelledby="work-h" className="relative">
      <div className="wrap pt-[clamp(6rem,14vw,12rem)]">
        <SectionHead n="02" id="work-h" title={work.title} intro={work.intro} />
      </div>
      <div ref={pin} className="lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <div ref={track} className="flex flex-col gap-10 px-[clamp(1.25rem,4vw,4rem)] pb-24 lg:flex-row lg:gap-8 lg:pb-0">
          {projects.map((p) => (
            <article
              key={p.slug}
              className="card flex shrink-0 flex-col gap-8 p-6 md:p-10 lg:w-[min(72vw,1080px)] lg:flex-row lg:items-center"
            >
              <div data-parallax className="w-full lg:w-1/2">
                <DeviceFrame label={p.name} withheld={p.withheld} />
              </div>
              <div className="flex flex-col lg:w-1/2">
                <p className="label mb-4">
                  {p.n} · <T>{p.kind}</T>
                </p>
                <h3 className="display h-lg !text-[clamp(2.25rem,4vw,3.75rem)]">
                  <T>{p.name}</T>
                </h3>
                {p.withheld && <p className="label mt-3 text-accent">Client project (name withheld)</p>}
                <p className="mt-5 max-w-[40ch] text-muted">
                  <T>{p.outcome}</T>
                </p>
                <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                  <dt className="label">Role</dt>
                  <dd>
                    <T>{p.role}</T>
                  </dd>
                  <dt className="label">Stack</dt>
                  <dd className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s}>
                        <T>{s}</T>
                      </span>
                    ))}
                  </dd>
                </dl>
                <Link href={`/work/${p.slug}`} className="btn btn-ghost mt-8 w-fit" data-cursor>
                  Open case study <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
