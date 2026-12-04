"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "../../../content/site";

declare global {
  interface Window {
    __nmReady?: boolean;
  }
}

/** True on the first visit of a session only. Repeat visits never see it. */
export function firstVisit() {
  try {
    return !sessionStorage.getItem("nm-seen");
  } catch {
    return false;
  }
}

export default function Preloader() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!firstVisit() || reduce) {
      window.__nmReady = true;
      window.dispatchEvent(new Event("nm:ready"));
      return;
    }
    const showId = setTimeout(() => setShow(true), 0);
    const done = () => {
      try {
        sessionStorage.setItem("nm-seen", "1");
      } catch {}
      setShow(false);
      window.__nmReady = true;
      window.dispatchEvent(new Event("nm:ready"));
    };
    const t = setTimeout(done, 1000);
    // (overlay appears on the next tick; total time stays about 1s)
    const skip = () => {
      clearTimeout(t);
      done();
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      clearTimeout(t);
      clearTimeout(showId);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[400] flex items-center justify-center bg-bg"
          exit={{ y: "-100%", transition: { duration: 0.8 } }}
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.12em" }}
            transition={{ duration: 0.8 }}
            className="display text-6xl text-fg"
          >
            {site.initials}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
