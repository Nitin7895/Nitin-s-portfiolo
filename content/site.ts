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
    github: "https://github.com/Nitin7895",
    linkedin: "https://www.linkedin.com/in/nitin-mishra-2a421037b",
    resume: "/resume.pdf", // put your PDF at /public/resume.pdf
    booking: "" as string, // none for now; set a URL to show a booking button
  },
  description:
    "Nitin Mishra is a full-stack developer in Gurgaon, India. He builds custom web apps, AI voice agents, business automations and websites.",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Clients", href: "#voices" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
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
      tech: ["Vapi", "OpenAI", "n8n"],
      example: "#work",
    },
    {
      id: "auto",
      icon: "flow",
      title: "Business automations",
      outcome: "Leads that land in your CRM without anyone copying them over.",
      detail: "API integrations, lead and CRM workflows, follow-ups.",
      tech: ["n8n", "Make", "Claude API"],
      example: "#workflows",
    },
    {
      id: "sites",
      icon: "window",
      title: "High-converting business websites",
      outcome: "A site that turns visitors into booked calls.",
      detail: "Fast, clear, built around one action: getting in touch.",
      tech: ["Next.js", "React", "Tailwind CSS"],
      example: "#work",
    },
  ],
};

export const work = {
  title: "Selected work",
  intro: "Real projects. Client work under NDA is labelled as such.",
};

/** Made-up example messages for the hero animation. Labelled "sample" on screen. */
export const heroSamples = [
  "Hi, can I get an appointment on Friday?",
  "My sink is leaking. Can someone come today?",
  "Do you install solar? I'd like a quote.",
];

export const demo = {
  title: "Watch a message become a booking.",
  note: "A demonstration with a sample message. Nothing is sent.",
  steps: [
    { name: "Message", text: "“Hi, do you have a slot this week?”" },
    { name: "Qualify", text: "The assistant asks what is needed and when." },
    { name: "Book", text: "The time goes into the calendar." },
    { name: "Follow up", text: "A confirmation and a reminder go out." },
  ],
};

export const howIWork = {
  title: "How I work",
  intro: "Four steps. You always know what happens next.",
  steps: [
    {
      n: "01",
      title: "Discovery",
      body: "A short call. We agree what you need, what done looks like and what it costs.",
      time: "Day 1",
      get: "A written scope you can approve.",
    },
    {
      n: "02",
      title: "Build",
      body: "I build in the open, with a working preview you can click through.",
      time: "Days 2–6 on a typical 5–7 day project.",
      get: "A live preview link from the first days.",
    },
    {
      n: "03",
      title: "Review",
      body: "You test it. I fix what you find until it is right.",
      time: "Live testing during the build.",
      get: "A clear list of changes, handled one by one.",
    },
    {
      n: "04",
      title: "Handover",
      body: "I launch it, show you how it works and hand it all over.",
      time: "Day 7",
      get: "Full code ownership, walkthrough videos and ongoing support.",
    },
  ],
};

export const skills = {
  title: "Skills",
  intro: "The tools I ship with.",
  groups: [
    { name: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
    { name: "Backend and APIs", items: ["Supabase", "Gmail API", "Google Maps API", "Stripe", "Twilio"] },
    { name: "Database", items: ["Supabase", "Airtable"] },
    { name: "AI", items: ["OpenAI", "Claude API", "Gemini API", "Vapi"] },
    { name: "Automation", items: ["n8n", "Make", "Zapier", "WhatsApp"] },
    { name: "Platforms and tools", items: ["Vercel", "GitHub", "Lovable", "Shopify", "Formspree"] },
  ],
};

export const workflows = {
  title: "Workflows I've built",
  intro: "Automation and AI systems, with what each one taught me.",
  items: [
    {
      name: "Google Maps lead scraper",
      category: "n8n · Data extraction",
      body: "Collects business listings and contact details from Google Maps, handles concurrency limits, removes duplicate places and exports a clean CSV for outreach.",
      impact: "Saves 4–5 hours of manual collection per list.",
      lesson: "Checkpointing and state management matter more than raw speed.",
      tools: ["n8n", "Google Maps API", "CSV export"],
    },
    {
      name: "Cold email follow-up system",
      category: "Gmail · Email automation",
      body: "Tracks opens, clicks and replies, tags leads by engagement and sends follow-ups on its own.",
      impact: "Cuts manual follow-up time by 70%.",
      lesson: "Hidden spans survive Gmail but not corporate gateways. Use opaque IDs and idempotency logs.",
      tools: ["n8n", "Gmail API", "Claude API"],
    },
    {
      name: "SEO keyword clustering pipeline",
      category: "AI pipeline · Content strategy",
      body: "Groups keywords by search intent, maps them against existing content, finds gaps and produces a content plan.",
      impact: "Organised a content strategy for 30K+ monthly impressions.",
      lesson: "Embeddings plus clustering is steadier than an LLM alone. Validate the schema so JSON never breaks.",
      tools: ["n8n", "Airtable", "Claude API"],
    },
    {
      name: "AI model evaluator",
      category: "LLM benchmarking",
      body: "Sends the same prompt to Claude, GPT-4 and Gemini in parallel, then compares answers and cost side by side.",
      impact: "Model choices based on data.",
      lesson: "Structured output matters. Parse and retry beats prompt wording.",
      tools: ["Claude API", "OpenAI API", "Gemini API"],
    },
  ],
  buildingTitle: "Building now",
  building: [
    {
      name: "Multi-tenant plumber SaaS",
      body: "White-label booking and dispatch for service businesses: AI lead capture, scheduling, invoicing and follow-ups. Next.js, Supabase, n8n.",
      status: "In development",
    },
    {
      name: "AI model evaluator",
      body: "A framework that helps teams compare models on accuracy, speed and cost for their own workflow.",
      status: "MVP live",
    },
  ],
};

export type Testimonial = {
  name?: string;
  role: string;
  quote: string;
  video: { src: string; poster: string; captions: string };
};

export const testimonials: { title: string; intro: string; items: Testimonial[] } = {
  title: "In their words",
  intro: "Two clients, on video.",
  items: [
    {
      name: "Tamada",
      role: "Co-founder, Rise Catalyst",
      quote:
        "He was very efficient and very communicative from the beginning. He asked the right questions… he delivered a really quick, responsive, beautiful website.",
      video: { src: "/media/tamada.mp4", poster: "/media/tamada.jpg", captions: "/media/tamada.vtt" },
    },
    {
      role: "Service business owner",
      quote: "My client list is going up, and I'm reaping all the benefits.",
      video: { src: "/media/service-client.mp4", poster: "/media/service-client.jpg", captions: "/media/service-client.vtt" },
    },
  ],
};

export const about = {
  title: "About",
  paragraphs: [
    "I'm Nitin, a full-stack developer based in Gurgaon, India. I build custom web apps, AI voice agents, business automations and websites for businesses that want something that works, not a template.",
    "You deal with me directly, with no agency layers. I write short updates, show working software early and hand over all the code and workflows to your own accounts.",
  ],
  facts: [
    { label: "Based in", value: "Gurgaon, India" },
    { label: "Working style", value: "Direct, short updates, early previews" },
    { label: "You keep", value: "All code and workflows" },
    { label: "Open to", value: "Full-stack and AI automation roles, select freelance work" },
  ],
};

export const contact = {
  title: "Have a project in mind?",
  intro: "Tell me what you need. I reply personally.",
};

export const footer = {
  copyright: `© ${new Date().getFullYear()} Nitin Mishra`,
};
