"use client";

import { useEffect, useRef, useState } from "react";
import { demo } from "../../../content/site";

export default function Demo() {
  const [step, setStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const running = step > 0 && step < demo.steps.length;

  const run = () => {
    timers.current.forEach(clearTimeout);
    setStep(1);
    timers.current = demo.steps.slice(1).map((_, i) => setTimeout(() => setStep(i + 2), (i + 1) * 1100));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <section id="demo" aria-labelledby="demo-h" className="sec">
      <h2 id="demo-h" className="display h-lg sec-title">
        {demo.title}
      </h2>
      <p className="soft">{demo.note}</p>
      <button type="button" onClick={run} disabled={running} className="send">
        {running ? "On its way…" : step ? "Send another" : "Send a lead"}
      </button>

      <ol className="track" aria-live="polite" style={{ "--p": Math.max(0, step - 1) / (demo.steps.length - 1) } as React.CSSProperties}>
        {demo.steps.map((s, i) => (
          <li key={s.name} className={i < step ? "on" : ""}>
            <p className="display h-md">{s.name}</p>
            <p className="soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
