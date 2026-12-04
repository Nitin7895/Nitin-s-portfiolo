import { howIWork as p } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { T } from "@/components/ui/Todo";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-h" className="section">
      <div className="wrap">
        <SectionHead n="04" id="process-h" title={p.title} intro={p.intro} />
        <ol>
          {p.steps.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={0.05 * i}>
                <div className="hair grid12 gap-y-4 py-10 md:py-14">
                  <span className="label col-span-12 md:col-span-1">{s.n}</span>
                  <h3 className="display h-md col-span-12 md:col-span-3">{s.title}</h3>
                  <p className="col-span-12 text-muted md:col-span-4">{s.body}</p>
                  <div className="col-span-12 space-y-3 text-sm md:col-span-4">
                    <p>
                      <span className="label mr-3">Time</span>
                      <T>{s.time}</T>
                    </p>
                    <p>
                      <span className="label mr-3">You get</span>
                      <T>{s.get}</T>
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
