"use client";

import { useEffect, useState } from "react";
import { site } from "../../content/site";

/** Live local time in Gurgaon (IST). Empty string until mounted to avoid hydration mismatch. */
export function useIST() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timezone,
    });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}
