/**
 * ALL site copy lives here. Edit text freely; components read from this file.
 * Anything starting with "TODO" renders as a loud placeholder on the page.
 * Rule: only facts from Nitin. Never invent clients, numbers, logos or skills.
 */

export const todo = (s: string) => `TODO: ${s}`;
export const isTodo = (s?: string | null) => !!s && s.startsWith("TODO");

export const site = {
  name: "Nitin Mishra",
  initials: "NM",
  role: "Full-stack developer",
  location: "Gurgaon, India",
  timezone: "Asia/Kolkata",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "nitinmishra04821@gmail.com",
  whatsapp: { display: "+91 92587 06148", href: "https://wa.me/919258706148" },
  links: {
    github: todo("add GitHub URL"),
    linkedin: todo("add LinkedIn URL"),
    resume: "/resume.pdf", // put your PDF at /public/resume.pdf
    booking: "" as string, // none for now; set a URL to show a booking button
  },
  description:
    "Nitin Mishra is a full-stack developer in Gurgaon, India. He builds custom web apps, AI voice agents, business automations and websites.",
};

export const nav = [
  { label: "Build", href: "#build" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  lines: ["Nitin Mishra,", "full-stack developer."],
  sub: "I build web apps, AI voice agents, automations and websites that earn their keep.",
  cycle: [
    "Custom web apps and SaaS",
    "AI voice agents and chatbots",
    "Business automations",
    "High-converting websites",
  ],
  primary: { label: "See what I've built", href: "#work" },
  secondary: { label: "Let's talk", href: "#contact" },
  trust: "Open to full-stack / AI automation roles and select freelance projects.",
  chips: [] as string[], // none until you give me real facts
};

export const build = {
  title: "What I can build for you",
  intro: "Four things, done properly. Plain outcomes, no jargon.",
  cards: [
    {
      id: "apps",
      icon: "layers",
      title: "Custom web apps and SaaS",
      outcome: "A dashboard your team runs the whole business from.",
      detail: "Multi-tenant systems, booking and lead systems, admin panels.",
      tech: ["Next.js", "TypeScript", "Supabase", "Vercel"],
      example: "#work",
    },
    {
      id: "voice",
      icon: "wave",
      title: "AI voice agents and chatbots",
      outcome: "An assistant that answers customers while you sleep.",
      detail: "Voice and chat agents wired to your calendar, CRM or inbox.",
      tech: ["OpenAI", "n8n", "Next.js"],
      example: "#work",
    },
    {
      id: "auto",
      icon: "flow",
      title: "Business automations",
      outcome: "Leads that land in your CRM without anyone copying them over.",
      detail: "API integrations, lead and CRM workflows, follow-ups.",
      tech: ["n8n", "OpenAI", "Supabase"],
      example: "#work",
    },
    {
      id: "sites",
      icon: "window",
      title: "High-converting business websites",
      outcome: "A site that turns visitors into booked calls.",
      detail: "Fast, clear, built around one action: getting in touch.",
      tech: ["Next.js", "TypeScript", "Vercel"],
      example: "#work",
    },
  ],
};

export const work = {
  title: "Selected work",
  intro: "Real projects. Client work under NDA is labelled as such.",
};

export const proof = {
  title: "What could automation save you?",
  intro:
    "A rough estimate you can edit. It uses your numbers, not mine. Treat it as a starting point for a conversation.",
  demo: {
    title: "Live demo",
    body: todo(
      "add a demo: chat widget, voice-agent sample audio or a Loom link. Remove this block if you have none."
    ),
  },
};

export const howIWork = {
  title: "How I work",
  intro: "Four steps. You always know what happens next.",
  steps: [
    {
      n: "01",
      title: "Discovery",
      body: "A short call. We agree what you need, what done looks like and what it costs.",
      time: todo("confirm timeline"),
      get: "A written scope you can approve.",
    },
    {
      n: "02",
      title: "Build",
      body: "I build in the open, with a working preview you can click through.",
      time: "Small projects: 5–7 days. TODO: confirm for your real range.",
      get: "A live preview link from the first days.",
    },
    {
      n: "03",
      title: "Review",
      body: "You test it. I fix what you find until it is right.",
      time: todo("confirm timeline"),
      get: "A clear list of changes, handled one by one.",
    },
    {
      n: "04",
      title: "Handover",
      body: "I launch it, show you how it works and hand it all over.",
      time: todo("confirm timeline"),
      get: "Full code ownership, walkthrough videos and a support window. TODO: confirm support length.",
    },
  ],
};

export const skills = {
  title: "Skills",
  intro: "Only tools I actually use.",
  groups: [
    { name: "Frontend", items: ["Next.js", "TypeScript", todo("add more")] },
    { name: "Backend", items: [todo("add backend skills (e.g. Node?)")] },
    { name: "Database", items: ["Supabase", todo("add (e.g. Postgres?)")] },
    { name: "AI and Automation", items: ["OpenAI", "n8n"] },
    { name: "DevOps and Tools", items: ["Vercel", todo("add more")] },
  ],
};

export type Testimonial = {
  name: string;
  role: string;
  company?: string;
  quote: string;
  video?: string;
  confirmed: boolean;
};

export const testimonials: { title: string; items: Testimonial[] } = {
  title: "In their words",
  items: [
    {
      name: "Tamada",
      role: "Co-founder",
      company: "Rise Catalyst",
      quote: todo("paste Tamada's real quote"),
      video: todo("add testimonial video link or file"),
      confirmed: true,
    },
    {
      name: "Anonymous",
      role: "Service business owner",
      quote: todo("paste the real quote. Only show once you confirm this testimonial"),
      confirmed: false,
    },
  ],
};

export const about = {
  title: "About",
  paragraphs: [
    "I'm Nitin, a full-stack developer based in Gurgaon, India. I build custom web apps, AI voice agents, business automations and websites for businesses that want something that works, not a template.",
    "I keep things simple. I write short updates, I show working software early, and I hand over everything I build. " +
      todo("add 1–2 true, personal lines: what you enjoy building, how you like to work"),
  ],
  portrait: todo("add portrait photo at /public/portrait.jpg"),
};

export const contact = {
  title: "Have a project in mind?",
  intro: "Tell me what you need. I reply personally.",
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Nitin Mishra`,
};
