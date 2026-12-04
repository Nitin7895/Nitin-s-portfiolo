import { todo } from "./site";

export type Project = {
  slug: string;
  n: string;
  name: string;
  kind: string;
  withheld?: boolean;
  outcome: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string;
  built: string;
  result: string;
  link: string;
  video: string;
  screenshots: string; // TODO until real images exist
  diagram?: boolean;
};

export const projects: Project[] = [
  {
    slug: "rise-catalyst",
    n: "01",
    name: "Rise Catalyst",
    kind: "Custom website",
    outcome: "A custom website for Rise Catalyst, built with co-founder Tamada.",
    role: todo("confirm your role (e.g. design + development)"),
    stack: [todo("add stack")],
    problem: todo("what problem did the site solve?"),
    approach: todo("how did you approach it?"),
    built: todo("what exactly did you build?"),
    // Unconfirmed number kept ONLY inside a TODO. Not shown as a fact.
    result: todo(
      "confirm result. Draft says bookings went from 4 to 19 per month. Keep only if true"
    ),
    link: todo("add live URL"),
    video: todo("add Tamada's testimonial video"),
    screenshots: todo("add screenshots to /public/projects/rise-catalyst/"),
  },
  {
    slug: "service-business",
    n: "02",
    name: "Service business website",
    kind: "Website and lead capture",
    withheld: true,
    outcome: "A website with lead capture for a service business.",
    role: todo("confirm your role"),
    stack: [todo("add stack")],
    problem: todo("what problem did it solve?"),
    approach: todo("how did you approach it?"),
    built: todo("what exactly did you build?"),
    result: todo(
      "confirm result. Draft says 15+ customers in the first two months. Keep only if true"
    ),
    link: "Client project (name withheld)",
    video: todo("add a clip if the client allows"),
    screenshots: todo("add redacted screenshots if allowed"),
  },
  {
    slug: "project-three",
    n: "03",
    name: todo("third project name"),
    kind: todo("AI voice agent or n8n automation?"),
    outcome: todo("one-line outcome"),
    role: todo("your role"),
    stack: [todo("add stack")],
    problem: todo("problem"),
    approach: todo("approach"),
    built: todo("what you built"),
    result: todo("real result, if any"),
    link: todo("link, or mark as client project (name withheld)"),
    video: todo("optional Loom or demo"),
    screenshots: todo("add screenshots"),
    diagram: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
