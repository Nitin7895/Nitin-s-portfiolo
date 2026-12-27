"use client";

import dynamic from "next/dynamic";
import { contact, site } from "../../../content/site";
import { MaskLines, Reveal } from "@/components/ui/Motion";
import { useToast } from "@/components/shell/Providers";
import { T } from "@/components/ui/Todo";

// Form libraries load only when the contact section is rendered on the client.
const ContactForm = dynamic(() => import("./ContactForm"), {
  ssr: false,
  loading: () => <p className="label">Loading form…</p>,
});

export default function Contact() {
  const toast = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      toast("Email copied to clipboard");
    } catch {
      toast(site.email);
    }
  };

  const links = [
    { label: "WhatsApp", text: site.whatsapp.display, href: site.whatsapp.href },
    { label: "LinkedIn", text: site.links.linkedin, href: site.links.linkedin },
    { label: "GitHub", text: site.links.github, href: site.links.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-h" className="section">
      <div className="wrap">
        <p className="label mb-8">09 · Contact</p>
        <h2 id="contact-h" className="display h-xl max-w-[12ch]">
          <MaskLines lines={["Have a project", "in mind?"]} inView />
        </h2>
        <p className="mt-8 max-w-[40ch] text-xl text-muted">{contact.intro}</p>

        <div className="grid12 mt-20 gap-y-14">
          <Reveal className="col-span-12 space-y-8 md:col-span-5">
            <div>
              <p className="label mb-2">Email</p>
              <button onClick={copy} data-cursor className="display text-left text-[clamp(1.4rem,2.4vw,2.2rem)] link-u break-all py-1">
                {site.email}
              </button>
              <p className="mt-2 text-sm text-muted">Click to copy.</p>
            </div>
            {links.map((l) => (
              <div key={l.label}>
                <p className="label mb-2">{l.label}</p>
                {l.href.startsWith("TODO") ? (
                  <T>{l.text}</T>
                ) : (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-u text-xl">
                    {l.text}
                  </a>
                )}
              </div>
            ))}
            {site.links.booking && (
              <a href={site.links.booking} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
                Book a call
              </a>
            )}
          </Reveal>

          <Reveal delay={0.15} className="col-span-12 md:col-span-6 md:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
