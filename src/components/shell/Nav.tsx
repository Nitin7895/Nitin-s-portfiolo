"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { nav, site } from "../../../content/site";
import { useIST } from "@/lib/useIST";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const time = useIST();
  const base = usePathname() === "/" ? "" : "/";

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("nm-theme", next);
    } catch {}
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-[100] flex justify-center px-3"
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ duration: 0.7 }}
    >
      <nav
        aria-label="Primary"
        className="flex max-w-full items-center gap-1 rounded-full border border-line bg-bg/70 py-1.5 pl-5 pr-1.5 backdrop-blur-xl"
      >
        <a href={`${base}#top`} className="display mr-3 text-2xl leading-none" aria-label="Back to top">
          {site.initials}
        </a>
        <ul className="hidden items-center md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={`${base}${n.href}`} className="block px-3 py-2 text-sm text-muted transition-colors hover:text-fg">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="label mx-2 hidden items-center gap-2 lg:flex" aria-label="Local time in Gurgaon">
          <span className="dot" aria-hidden />
          <span className="min-w-[4.5ch]">{time || "--:--"}</span> IST
        </span>
        <button
          onClick={toggle}
          aria-label="Toggle light or dark theme"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:text-accent"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <g className="icon-sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </g>
            <path className="icon-moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        </button>
        <a href={`${base}#contact`} className="btn btn-primary !px-4 !py-2 text-sm">
          Let&apos;s talk
        </a>
      </nav>
    </motion.header>
  );
}
