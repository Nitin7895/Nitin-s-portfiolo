import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "../../../../content/projects";
import { isTodo } from "../../../../content/site";
import { T } from "@/components/ui/Todo";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { WorkflowDiagram } from "@/components/ui/WorkflowDiagram";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { Reveal } from "@/components/ui/Motion";
import Nav from "@/components/shell/Nav";
import Footer from "@/components/sections/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const name = isTodo(p.name) ? "Case study" : p.name;
  return { title: name, description: isTodo(p.outcome) ? undefined : p.outcome };
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];

  const rows: [string, string][] = [
    ["Problem", p.problem],
    ["Approach", p.approach],
    ["What I built", p.built],
    ["My role", p.role],
    ["Result", p.result],
  ];

  return (
    <>
      <Nav />
      <main id="main" className="wrap pb-24 pt-36">
        <Link href="/#work" className="label link-u">
          ← All work
        </Link>
        <p className="label mt-12">
          {p.n} · <T>{p.kind}</T>
        </p>
        <h1 className="display h-xl mt-4 max-w-[14ch]">
          <T>{p.name}</T>
        </h1>
        {p.withheld && <p className="label mt-4 text-accent">Client project (name withheld)</p>}
        <p className="mt-8 max-w-[44ch] text-xl text-muted">
          <T>{p.outcome}</T>
        </p>

        {p.screenshots && (
          <div className="mt-20">
            <DeviceFrame label={p.name} withheld={p.withheld} />
            <p className="mt-10 text-center text-sm">
              <T>{p.screenshots}</T>
            </p>
          </div>
        )}

        <div className="mt-24">
          {rows.map(([k, v]) => (
            <Reveal key={k}>
              <div className="hair grid12 gap-y-3 py-10">
                <h2 className="label col-span-12 md:col-span-3">{k}</h2>
                <p className="col-span-12 text-xl md:col-span-9">
                  <T>{v}</T>
                </p>
              </div>
            </Reveal>
          ))}
          <div className="hair grid12 gap-y-3 py-10">
            <h2 className="label col-span-12 md:col-span-3">Stack</h2>
            <p className="col-span-12 flex flex-wrap gap-3 md:col-span-9">
              {p.stack.map((s) => (
                <span key={s} className={isTodo(s) ? "" : "label rounded-full border border-line px-3 py-1"}>
                  <T>{s}</T>
                </span>
              ))}
            </p>
          </div>
          {p.link && (
            <div className="hair grid12 gap-y-3 py-10">
              <h2 className="label col-span-12 md:col-span-3">Live site</h2>
              <p className="col-span-12 md:col-span-9">
                <T>{p.link}</T>
              </p>
            </div>
          )}
          {p.video && (
            <div className="hair grid12 gap-y-3 py-10">
              <h2 className="label col-span-12 md:col-span-3">The client, on video</h2>
              <div className="col-span-12 md:col-span-6">
                <VideoPlayer video={p.video} label={`Client video about ${p.name}`} className="max-h-[70vh] object-contain" />
              </div>
            </div>
          )}
        </div>

        {p.diagram && (
          <div className="mt-16">
            <h2 className="label mb-6">How it fits together</h2>
            <div className="card p-6 md:p-10">
              <WorkflowDiagram nodes={p.diagram} />
            </div>
          </div>
        )}

        <Link href={`/work/${next.slug}`} className="hair mt-24 block pt-10" data-cursor>
          <span className="label">Next project</span>
          <span className="display h-lg mt-3 block">
            <T>{next.name}</T> →
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
