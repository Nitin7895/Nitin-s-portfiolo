"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav, site } from "../../../content/site";

/** Appears once the opening screen has scrolled away (or at once on inner pages). */
export default function TopBar({ always = false }: { always?: boolean }) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const show = always || past;
  const base = always ? "/" : "";
  return (
    <header className={`topbar ${show ? "is-on" : ""}`} inert={!show}>
      <Link href="/" className="topbar-name">
        {site.name}
      </Link>
      <nav aria-label="Primary">
        {nav.map((n) => (
          <a key={n.href} href={`${base}${n.href}`} className="topbar-link">
            {n.label}
          </a>
        ))}
        <a href={`${base}#contact`} className="a">
          Let&apos;s talk
        </a>
      </nav>
    </header>
  );
}
