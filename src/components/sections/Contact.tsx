"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contact, site } from "../../../content/site";
import { contactSchema, type ContactInput } from "@/lib/contactSchema";
import { MaskLines, Reveal, Magnetic } from "@/components/ui/Motion";
import { useToast } from "@/components/shell/Providers";
import { T } from "@/components/ui/Todo";

export default function Contact() {
  const toast = useToast();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "fail">("idle");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      toast("Email copied to clipboard");
    } catch {
      toast(site.email);
    }
  };

  const onSubmit = async (data: ContactInput) => {
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error();
      setState("sent");
    } catch {
      setState("fail");
    }
  };

  const v = getValues();
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(
    `${v.message ?? ""}\n\n${v.name ?? ""}`
  )}`;

  const links = [
    { label: "WhatsApp", text: site.whatsapp.display, href: site.whatsapp.href },
    { label: "LinkedIn", text: site.links.linkedin, href: site.links.linkedin },
    { label: "GitHub", text: site.links.github, href: site.links.github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-h" className="section">
      <div className="wrap">
        <p className="label mb-8">08 · Contact</p>
        <h2 id="contact-h" className="display h-xl max-w-[12ch]">
          <MaskLines lines={["Have a project", "in mind?"]} inView />
        </h2>
        <p className="mt-8 max-w-[40ch] text-xl text-muted">{contact.intro}</p>

        <div className="grid12 mt-20 gap-y-14">
          <Reveal className="col-span-12 space-y-8 md:col-span-5">
            <div>
              <p className="label mb-2">Email</p>
              <button onClick={copy} data-cursor className="display text-left text-[clamp(1.4rem,2.4vw,2.2rem)] link-u break-all">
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
            {state === "sent" ? (
              <div className="card p-10" role="status">
                <h3 className="display h-md">Thanks. Message received.</h3>
                <p className="mt-3 text-muted">I&apos;ll reply to you personally.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8" aria-label="Contact form">
                {/* honeypot: real people never see or fill this */}
                <div aria-hidden className="absolute -left-[9999px]">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" {...register("website")} />
                  </label>
                </div>
                {(
                  [
                    ["name", "Your name", "text", "name"],
                    ["email", "Your email", "email", "email"],
                  ] as const
                ).map(([k, label, type, ac]) => (
                  <div key={k}>
                    <label htmlFor={k} className="label">
                      {label}
                    </label>
                    <input
                      id={k}
                      type={type}
                      autoComplete={ac}
                      aria-invalid={!!errors[k]}
                      aria-describedby={errors[k] ? `${k}-e` : undefined}
                      {...register(k)}
                      className="mt-2 w-full border-b border-line bg-transparent py-3 text-xl outline-none transition-colors focus:border-accent"
                    />
                    {errors[k] && (
                      <p id={`${k}-e`} role="alert" className="mt-2 text-sm text-accent">
                        {errors[k]?.message}
                      </p>
                    )}
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="label">
                    What do you need?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-e" : undefined}
                    {...register("message")}
                    className="mt-2 w-full resize-none border-b border-line bg-transparent py-3 text-xl outline-none transition-colors focus:border-accent"
                  />
                  {errors.message && (
                    <p id="message-e" role="alert" className="mt-2 text-sm text-accent">
                      {errors.message.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Magnetic>
                    <button type="submit" disabled={state === "sending"} className="btn btn-primary disabled:opacity-60">
                      {state === "sending" ? "Sending…" : "Send message"}
                    </button>
                  </Magnetic>
                  {state === "fail" && (
                    <p role="alert" className="text-sm text-muted">
                      Couldn&apos;t send it.{" "}
                      <a className="link-u text-accent" href={mailto}>
                        Email me directly instead
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
