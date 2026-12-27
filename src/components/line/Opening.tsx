"use client";

import { build, hero, nav, site } from "../../../content/site";
import { useIST } from "@/lib/useIST";

const roman = ["i", "ii", "iii", "iv"];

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

      <h1 className="open-name" aria-label={`${site.name}, ${site.role}`}>
        <span aria-hidden>
          Nit
          <span className="open-i">
            ı<span data-line-start className="open-dot" />
          </span>
          n
        </span>
        <span aria-hidden className="open-second">
          Mishra
        </span>
      </h1>

      <div className="open-foot">
        <p className="open-lede">
          I build the things that turn a <em>message</em> into a <em>booking</em>.
        </p>
        <ol className="open-index">
          {hero.cycle.map((c, i) => (
            <li key={c}>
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
