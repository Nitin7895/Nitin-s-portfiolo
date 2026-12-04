"use client";

import { useState } from "react";
import { proof } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { T } from "@/components/ui/Todo";

const fmt = (n: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);

function Field({
  id,
  label,
  hint,
  value,
  set,
  max,
  suffix,
}: {
  id: string;
  label: string;
  hint: string;
  value: number;
  set: (n: number) => void;
  max?: number;
  suffix: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label block">
        {label}
      </label>
      <div className="mt-2 flex items-baseline gap-3 border-b border-line pb-2 focus-within:border-accent">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={max}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => set(Math.max(0, Math.min(max ?? 1e6, Number(e.target.value) || 0)))}
          className="display w-full bg-transparent text-5xl tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <span className="label whitespace-nowrap">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-muted">{hint}</p>
    </div>
  );
}

export default function Proof() {
  // Starting values are neutral placeholders for the user to overwrite, not claims.
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(20);
  const [pct, setPct] = useState(50);

  const savedWeek = (hours * pct) / 100;
  const savedMonth = savedWeek * 4.33;
  const costMonth = savedMonth * rate;

  return (
    <section id="proof" aria-labelledby="proof-h" className="section">
      <div className="wrap">
        <SectionHead n="03" id="proof-h" title={proof.title} intro={proof.intro} />
        <div className="grid12 gap-y-10">
          <Reveal className="col-span-12 grid gap-8 md:col-span-7 md:grid-cols-1">
            <Field
              id="hrs"
              label="Hours per week on repetitive tasks"
              hint="Copying leads, answering the same questions, updating sheets."
              value={hours}
              set={setHours}
              max={168}
              suffix="hrs / wk"
            />
            <Field
              id="rate"
              label="Hourly cost of that time"
              hint="What an hour of your own or your team's time is worth."
              value={rate}
              set={setRate}
              suffix="per hr"
            />
            <Field
              id="pct"
              label="Share of those tasks that could be automated"
              hint="Your best guess. Be conservative."
              value={pct}
              set={setPct}
              max={100}
              suffix="%"
            />
          </Reveal>
          <Reveal delay={0.15} className="col-span-12 md:col-span-5">
            <div className="card flex h-full flex-col justify-between gap-10 p-8 md:p-10">
              <p className="label">Estimate, not a promise</p>
              <div aria-live="polite">
                <p className="display text-[clamp(3.5rem,7vw,6rem)] text-accent tabular-nums">{fmt(savedMonth)}</p>
                <p className="label mt-2">hours saved per month</p>
                <p className="display mt-8 text-4xl tabular-nums">{fmt(costMonth)}</p>
                <p className="label mt-2">of time cost per month (your currency)</p>
              </div>
              <p className="text-sm text-muted">
                Maths: hours × share automated × 4.33 weeks. Real savings depend on the work. Let&apos;s check yours on a
                call.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <div className="card p-8 md:p-10">
            <p className="label mb-3">{proof.demo.title}</p>
            <T>{proof.demo.body}</T>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
