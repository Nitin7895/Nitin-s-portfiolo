import { workflows } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal, Spot } from "@/components/ui/Motion";

export default function Workflows() {
  return (
    <section id="workflows" aria-labelledby="workflows-h" className="section">
      <div className="wrap">
        <SectionHead n="03" id="workflows-h" title={workflows.title} intro={workflows.intro} />
        <div className="grid12 gap-y-4 md:gap-y-6">
          {workflows.items.map((w, i) => (
            <Reveal key={w.name} delay={(i % 2) * 0.1} className="col-span-12 md:col-span-6">
              <Spot as="article" className="flex h-full flex-col p-7 md:p-10">
                <p className="label">{w.category}</p>
                <h3 className="display h-md mt-4">{w.name}</h3>
                <p className="mt-4 text-muted">{w.body}</p>
                <p className="mt-6 text-accent">{w.impact}</p>
                <p className="hair mt-6 pt-4 text-sm text-muted">
                  <span className="label mr-2">Learned</span>
                  {w.lesson}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {w.tools.map((t) => (
                    <li key={t} className="label rounded-full border border-line px-3 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </Spot>
            </Reveal>
          ))}
        </div>
        <div className="mt-20">
          <h3 className="label mb-6">{workflows.buildingTitle}</h3>
          {workflows.building.map((b) => (
            <div key={b.name} className="hair grid12 gap-y-3 py-8">
              <p className="display col-span-12 text-3xl md:col-span-4">{b.name}</p>
              <p className="col-span-12 text-muted md:col-span-6">{b.body}</p>
              <p className="label col-span-12 md:col-span-2">{b.status}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
