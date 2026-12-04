"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { site } from "../../../content/site";
import { contactSchema, type ContactInput } from "@/lib/contactSchema";
import { Magnetic } from "@/components/ui/Motion";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "fail">("idle");
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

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
    `${v.message ?? ""}

${v.name ?? ""}`
  )}`;

  return (
    <>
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
    </>
  );
}
