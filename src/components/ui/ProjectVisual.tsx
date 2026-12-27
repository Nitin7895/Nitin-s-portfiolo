import type { Project } from "../../../content/projects";

/** The project's real result, drawn large. Used instead of empty device mockups. */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const s = project.stat;
  return (
    <div
      className={`relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-2xl border border-line p-6 md:p-8 ${className ?? ""}`}
      style={{ background: "radial-gradient(120% 100% at 100% 0%, var(--glow), transparent 60%), var(--bg)" }}
    >
      <p className="label">{s.heading}</p>

      {s.type === "compare" && (
        <div className="flex flex-1 items-end gap-4 pt-6 md:gap-8" role="img" aria-label={`From ${s.before} to ${s.after} ${s.unit}`}>
          {[
            { v: s.before, l: "Before", on: false },
            { v: s.after, l: "After", on: true },
          ].map((b) => (
            <div key={b.l} className="flex h-full flex-1 flex-col justify-end">
              <p className={`display text-[clamp(3rem,6vw,6rem)] tabular-nums ${b.on ? "text-accent" : "text-muted"}`}>{b.v}</p>
              <div
                className={`mt-3 rounded-t-lg ${b.on ? "bg-accent" : "bg-line"}`}
                style={{ height: `${(b.v / s.after) * 7}rem` }}
              />
              <p className="label mt-3">{b.l}</p>
            </div>
          ))}
        </div>
      )}

      {s.type === "count" && (
        <div className="flex flex-1 flex-col justify-center py-6">
          <p className="display text-[clamp(6rem,13vw,12rem)] leading-none text-accent tabular-nums">{s.value}</p>
          <div className="mt-6 grid max-w-[18rem] grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5" aria-hidden>
            {Array.from({ length: s.dots }, (_, i) => (
              <span key={i} className="aspect-square rounded-full bg-accent" style={{ opacity: 0.35 + (i / Math.max(1, s.dots - 1)) * 0.65 }} />
            ))}
          </div>
        </div>
      )}

      {s.type === "reduce" && (
        <div className="flex flex-1 flex-col justify-center py-6">
          <p className="display text-[clamp(5rem,11vw,10rem)] leading-none text-accent tabular-nums">−{s.percent}%</p>
          <div className="mt-8 space-y-3" role="img" aria-label={`Manual time reduced by ${s.percent} percent`}>
            <div className="h-3 w-full rounded-full bg-line" />
            <div className="h-3 rounded-full bg-accent" style={{ width: `${100 - s.percent}%` }} />
          </div>
        </div>
      )}

      <div className="hair flex flex-wrap justify-between gap-2 pt-4">
        <p className="text-sm">{s.unit}</p>
        <p className="label">{s.note}</p>
      </div>
    </div>
  );
}
