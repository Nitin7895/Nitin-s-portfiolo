import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "../../../../content/projects";
import { isTodo } from "../../../../content/site";
import TopBar from "@/components/line/TopBar";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { WorkflowDiagram } from "@/components/ui/WorkflowDiagram";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.outcome } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  // Anything not filled in yet (TODO…) is simply left out of the public page.
  const rows = [
    ["Problem", p.problem],
    ["Approach", p.approach],
    ["What I built", p.built],
    ["My role", p.role],
    ["Result", p.result],
    ["Stack", p.stack.join(", ")],
  ].filter((r): r is [string, string] => Boolean(r[1]) && !isTodo(r[1]));

  return (
    <>
      <TopBar always />
      <main id="main" style={{ paddingInline: "var(--pad)" }} className="pb-24 pt-28">
        <Link href="/#work" className="a">
          All work
        </Link>
        <p className="small mt-10">
          No. {p.n} · {p.withheld ? "Client name withheld" : p.kind}
        </p>
        <h1 className="display h-xl mt-4 max-w-[14ch]">{p.name}</h1>
        <p className="display h-md mt-8 max-w-[30ch]">{p.outcome}</p>

        <ProjectVisual project={p} className="mt-14 min-h-[26rem]" />

        <dl className="mt-16">
          {rows.map(([k, v]) => (
            <div key={k} className="row index-row">
              <dt className="small">{k}</dt>
              <dd className="max-w-[60ch] text-lg">{v}</dd>
            </div>
          ))}
          {p.link && !isTodo(p.link) && (
            <div className="row index-row">
              <dt className="small">Live site</dt>
              <dd>
                <a className="a" href={p.link} target="_blank" rel="noopener noreferrer">
                  {p.link}
                </a>
              </dd>
            </div>
          )}
        </dl>

        {p.diagram && (
          <div className="mt-16">
            <h2 className="small mb-6">How it fits together</h2>
            <WorkflowDiagram nodes={p.diagram} />
          </div>
        )}

        {p.video && (
          <div className="mt-16 max-w-3xl">
            <h2 className="small mb-4">The client, on video</h2>
            <video className="max-h-[75svh] w-full object-contain" controls playsInline preload="none" poster={p.video.poster}>
              <source src={p.video.src} type="video/mp4" />
              <track kind="captions" src={p.video.captions} srcLang="en" label="English" default />
            </video>
          </div>
        )}

        <Link href={`/work/${next.slug}`} className="hair mt-24 block pt-10">
          <span className="small">Next project</span>
          <span className="display h-lg mt-3 block">{next.name}</span>
        </Link>
      </main>
    </>
  );
}
