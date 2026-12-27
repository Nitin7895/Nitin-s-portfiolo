import { todo } from "./site";

export type Video = { src: string; poster: string; captions: string };

export type Stat = { heading: string; unit: string; note: string } & (
  | { type: "compare"; before: number; after: number }
  | { type: "count"; value: string; dots: number }
  | { type: "reduce"; percent: number }
);

export type Project = {
  slug: string;
  n: string;
  name: string;
  kind: string;
  withheld?: boolean;
  outcome: string;
  /** [plain, emphasised, plain] */
  headline: [string, string, string];
  role: string;
  stack: string[];
  problem?: string;
  approach?: string;
  built: string;
  result: string;
  link?: string;
  video?: Video;
  stat: Stat;
  diagram?: { label: string; sub: string }[];
};

export const videos = {
  tamada: { src: "/media/tamada.mp4", poster: "/media/tamada.jpg", captions: "/media/tamada.vtt" },
  service: { src: "/media/service-client.mp4", poster: "/media/service-client.jpg", captions: "/media/service-client.vtt" },
} satisfies Record<string, Video>;

export const projects: Project[] = [
  {
    slug: "dental-booking",
    headline: ["A dental clinic’s bookings,", "from four to nineteen", "a month."],
    n: "01",
    name: "Dental booking system",
    kind: "Booking system and lead capture",
    withheld: true,
    outcome: "Monthly bookings grew from 4 to 19.",
    role: "Lead developer",
    stack: ["Next.js", "Supabase", "Resend", "WhatsApp", "Stripe"],
    built: "A booking system with lead capture for a dental clinic, live and with ongoing support.",
    result: "4 → 19 bookings a month (+375%).",
    stat: { type: "compare", before: 4, after: 19, heading: "Bookings per month", unit: "4 → 19 bookings a month", note: "+375%" },
  },
  {
    slug: "rise-catalyst",
    headline: ["Rise Catalyst, from concept to live in", "five days", "."],
    n: "02",
    name: "Rise Catalyst",
    kind: "Custom website",
    outcome: "A custom website built to bring in more business leads.",
    role: "Website design and build",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel"],
    problem: "Rise Catalyst needed a professional custom website, built quickly, to bring in more business leads.",
    approach: "A fast, responsive site with clear paths that turn visitors into leads.",
    built: "A custom, fast-loading, fully responsive business website, designed to convert visitors into qualified leads.",
    result: "Live 5 days after the concept.",
    link: todo("add the Rise Catalyst live URL"),
    video: videos.tamada,
    stat: { type: "count", value: "5", dots: 5, heading: "Concept to live", unit: "Days from concept to live", note: "Custom website" },
  },
  {
    slug: "service-business",
    headline: ["A service business with", "fifteen new customers", "in two months."],
    n: "03",
    name: "Service business website",
    kind: "Website and lead capture",
    withheld: true,
    outcome: "15+ new customers in the first two months.",
    role: "Design and development",
    stack: ["React", "Next.js", "n8n", "Formspree"],
    problem: "The owner had tried building a site alone and was unsure about paying a developer for one.",
    approach: "A professionally organised site with a clean interface and simple lead capture.",
    built: "A clean, well organised website with streamlined lead capture so potential clients can get in touch easily.",
    result: "15+ customers acquired in the first two months. Live in 4 days.",
    video: videos.service,
    stat: { type: "count", value: "15+", dots: 15, heading: "New customers", unit: "In the first two months", note: "Live in 4 days" },
  },
  {
    slug: "cold-email-follow-up",
    headline: ["Follow-ups that", "send themselves", "."],
    n: "04",
    name: "Cold email follow-up system",
    kind: "n8n + Claude automation",
    outcome: "Manual follow-up time cut by 70%.",
    role: "Design and build",
    stack: ["n8n", "Gmail API", "Claude API"],
    problem: "Following up by hand takes time, and it is easy to lose track of who engaged.",
    approach: "Track what each lead does, tag them by engagement, and trigger the next follow-up automatically.",
    built: "A Gmail automation on n8n and Claude that tracks opens, clicks and replies, tags leads and fires smart follow-ups. Lesson learned: hidden tracking spans survive Gmail but not corporate gateways, so it needs opaque IDs and idempotency logs.",
    result: "Manual follow-up time reduced by 70%.",
    stat: { type: "reduce", percent: 70, heading: "Manual follow-up time", unit: "Less time spent following up", note: "n8n + Claude" },
    diagram: [
      { label: "Gmail", sub: "opens · clicks · replies" },
      { label: "n8n workflow", sub: "track + route" },
      { label: "Claude", sub: "smart follow-up" },
      { label: "Lead tags", sub: "by engagement" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
