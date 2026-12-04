"use client";

import { site } from "../../../content/site";
import { footer } from "../../../content/site";
import { useIST } from "@/lib/useIST";
import { T } from "@/components/ui/Todo";

export default function Footer() {
  const time = useIST();
  const social = [
    ["GitHub", site.links.github],
    ["LinkedIn", site.links.linkedin],
    ["WhatsApp", site.whatsapp.href],
  ] as const;
  return (
    <footer className="hair">
      <div className="wrap grid12 gap-y-8 py-12 text-sm">
        <div className="col-span-12 md:col-span-4">
          <p className="display text-3xl">{site.name}</p>
          <p className="label mt-2">
            {site.location} · {time || "--:--"} IST
          </p>
        </div>
        <ul className="col-span-12 flex flex-wrap gap-x-6 gap-y-2 md:col-span-5">
          {social.map(([l, h]) => (
            <li key={l}>
              {h.startsWith("TODO") ? (
                <T>{`TODO: ${l} URL`}</T>
              ) : (
                <a href={h} target="_blank" rel="noopener noreferrer" className="link-u">
                  {l}
                </a>
              )}
            </li>
          ))}
          <li>
            <a href={site.links.resume} download className="link-u text-accent">
              Download resume
            </a>
          </li>
        </ul>
        <div className="col-span-12 flex items-start justify-between gap-6 md:col-span-3 md:justify-end">
          <p className="text-muted">{footer.copyright}</p>
          <a href="#top" className="link-u">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
