"use client";

import { build, hero, nav, site } from "../../../content/site";
import { useIST } from "@/lib/useIST";
import { Proof, Ticket } from "./HeroLive";

const roman = ["i", "ii", "iii", "iv"];

/** One letter of the name: rises in on load, lifts and turns red under the cursor. */
function Letter({ k, children }: { k: number; children: React.ReactNode }) {
  return (
    <span className="ltr" style={{ "--k": k } as React.CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

export default function Opening() {
  const time = useIST();
  return (
    <section id="top" className="open">
      <header className="open-mast">
        <span>{site.role}</span>
        <span className="open-time">Gurgaon, {time || "--:--"} IST</span>
        <nav aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="open-link">
              {n.label}
            </a>
          ))}
          <a href="#contact" className="a">
            Let&apos;s talk
          </a>
        </nav>
      </header>

      <div className="open-stage">
        <h1 className="open-name" aria-label={`${site.name}, ${site.role}`}>
          <span aria-hidden>
            <Letter k={0}>N</Letter>
            <Letter k={1}>i</Letter>
            <Letter k={2}>t</Letter>
            <Letter k={3}>
              <span className="open-i">
                ı<span data-line-start className="open-dot" />
              </span>
            </Letter>
            <Letter k={4}>n</Letter>
          </span>
          <span aria-hidden className="open-second">
            {[..."Mishra"].map((c, i) => (
              <Letter key={i} k={i + 5}>
                {c}
              </Letter>
            ))}
          </span>
        </h1>
        <Ticket />
        <Proof />
      </div>

      <div className="open-foot">
        <p className="open-lede">
          I build the things that turn a <em>message</em> into a <em>booking</em>.
        </p>
        <ol className="open-index">
          {hero.cycle.map((c, i) => (
            <li key={c} style={{ "--k": i } as React.CSSProperties}>
              <a href={`#build-${build.cards[i].id}`}>
                <span>{roman[i]}</span>
                {c}
              </a>
            </li>
          ))}
        </ol>
        <div className="open-act">
          <a href={hero.primary.href} className="a">
            {hero.primary.label}
          </a>
          <a href={hero.secondary.href} className="a">
            {hero.secondary.label}
          </a>
          <p>{hero.trust}</p>
        </div>
      </div>
    </section>
  );
}
