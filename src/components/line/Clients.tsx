"use client";

import { useEffect, useState } from "react";
import { testimonials, type Testimonial } from "../../../content/site";

type Cue = { start: number; end: number; text: string };

const seconds = (t: string) => t.split(":").reduce((a, v) => a * 60 + Number(v), 0);

function parse(vtt: string): Cue[] {
  return vtt
    .split(/\r?\n\r?\n/)
    .map((block) => {
      const lines = block.split(/\r?\n/);
      const i = lines.findIndex((l) => l.includes("-->"));
      if (i < 0) return null;
      const [a, b] = lines[i].split("-->").map((t) => seconds(t.trim()));
      return { start: a, end: b, text: lines.slice(i + 1).join(" ") };
    })
    .filter((c): c is Cue => c !== null);
}

/** The client speaks; their words arrive beside the video, line by line. */
function Client({ t, flip }: { t: Testimonial; flip: boolean }) {
  const [cues, setCues] = useState<Cue[]>([]);
  const [at, setAt] = useState<number | null>(null);

  useEffect(() => {
    fetch(t.video.captions)
      .then((r) => r.text())
      .then((v) => setCues(parse(v)))
      .catch(() => {});
  }, [t.video.captions]);

  const line = at === null ? undefined : cues.find((c) => at >= c.start && at < c.end);

  return (
    <figure className={`client ${flip ? "flip" : ""}`}>
      <video
        controls
        playsInline
        preload="none"
        poster={t.video.poster}
        aria-label={`Video testimonial from ${t.name ?? t.role}`}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onEnded={() => setAt(null)}
      >
        <source src={t.video.src} type="video/mp4" />
        <track kind="captions" src={t.video.captions} srcLang="en" label="English" />
      </video>
      <div>
        <blockquote className="display" aria-live="off">
          {line ? <span key={line.start} className="spoken">{line.text}</span> : <>“{t.quote}”</>}
        </blockquote>
        <figcaption>
          {t.name && <span>{t.name}</span>}
          <span className="soft">{t.role}</span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function Clients() {
  return (
    <section id="voices" aria-labelledby="voices-h" className="sec">
      <h2 id="voices-h" className="display h-lg sec-title">
        {testimonials.title}
      </h2>
      {testimonials.items.map((t, i) => (
        <Client key={t.role} t={t} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
