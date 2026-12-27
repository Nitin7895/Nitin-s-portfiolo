"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contact, footer, site } from "../../../content/site";
import { contactSchema, type ContactInput } from "@/lib/contactSchema";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "fail">("idle");
  const [copied, setCopied] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const send = async (data: ContactInput) => {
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

  const mail = () => {
    const v = getValues();
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(
      `${v.message ?? ""}\n\n${v.name ?? ""}`
    )}`;
  };

  const err = (k: "message" | "name" | "email") =>
    errors[k] && (
      <p id={`${k}-e`} role="alert" className="error">
        {errors[k]?.message}
      </p>
    );
  const a11y = (k: "message" | "name" | "email") => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-e` : undefined,
  });

  return (
    <section id="contact" aria-labelledby="contact-h" className="sec contact">
      <h2 id="contact-h" className="display h-xl">
        {contact.title}
      </h2>
      <p className="soft">{contact.intro}</p>

      {state === "sent" ? (
        <p role="status" className="display h-md sent">
          Thank you. Your message has arrived, and I&apos;ll reply personally.
        </p>
      ) : (
        <form onSubmit={handleSubmit(send)} noValidate aria-label="Contact form">
          <div aria-hidden className="pot">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" {...register("website")} />
            </label>
          </div>
          <div className="field field-main">
            <label htmlFor="message">What do you need?</label>
            <input id="message" data-line-end autoComplete="off" {...a11y("message")} {...register("message")} />
            {err("message")}
          </div>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" autoComplete="name" {...a11y("name")} {...register("name")} />
            {err("name")}
          </div>
          <div className="field">
            <label htmlFor="email">Your email</label>
            <input id="email" type="email" autoComplete="email" {...a11y("email")} {...register("email")} />
            {err("email")}
          </div>
          <div className="submit">
            <button type="submit" className="send" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
            {state === "fail" && (
              <p role="alert">
                That didn&apos;t send.{" "}
                <button type="button" className="a" onClick={mail}>
                  Email me directly
                </button>
              </p>
            )}
          </div>
        </form>
      )}

      <ul className="ways">
        <li>
          <button type="button" className="a" onClick={copy}>
            {site.email}
          </button>
          <span role="status" className="small">
            {copied ? "Copied" : "Click to copy"}
          </span>
        </li>
        <li>
          <a className="a" href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.whatsapp.display}
          </a>
        </li>
        <li>
          <a className="a" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a className="a" href={site.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
        <li>
          <a className="a" href={site.links.resume} download>
            Download resume
          </a>
        </li>
      </ul>

      <footer className="colophon">
        <span>{footer.copyright}</span>
        <span>{site.location}</span>
        <a href="#top" className="a">
          Back to top
        </a>
      </footer>
    </section>
  );
}
