"use client";

import { useEffect, useState } from "react";
import { heroSamples } from "../../../content/site";

/** A sample message types itself out, then gets stamped "Booked". Loops. */
export function Ticket() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const msg = heroSamples[i];
  const done = n >= msg.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setN(heroSamples[0].length), 0);
      return () => clearTimeout(t);
    }
    const t = done
      ? setTimeout(() => {
          setI((v) => (v + 1) % heroSamples.length);
          setN(0);
        }, 2600)
      : setTimeout(() => setN((v) => v + 1), n === 0 ? 700 : 42);
    return () => clearTimeout(t);
  }, [n, done]);

  return (
    <div className="ticket" aria-hidden>
      <p className="small">A sample enquiry</p>
      <p className="ticket-msg">
        {msg.slice(0, n)}
        <span className="caret" />
      </p>
      <p className={`stamp ${done ? "on" : ""}`}>Booked</p>
    </div>
  );
}

function Count({ from, to }: { from: number; to: number }) {
  const [v, setV] = useState(from);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = still ? 1 : Math.min(1, Math.max(0, (now - t0 - 900) / 1600));
      setV(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to]);
  return <>{v}</>;
}

export function Proof() {
  return (
    <ul className="proof" aria-label="Results">
      <li>
        <b>
          4<i>→</i>
          <Count from={4} to={19} />
        </b>
        <span>bookings a month, dental clinic</span>
      </li>
      <li>
        <b>
          <Count from={0} to={15} />
          <sup>+</sup>
        </b>
        <span>new customers in two months, service business</span>
      </li>
      <li>
        <b>
          <Count from={0} to={70} />
          <sup>%</sup>
        </b>
        <span>less time on manual follow-up</span>
      </li>
    </ul>
  );
}
