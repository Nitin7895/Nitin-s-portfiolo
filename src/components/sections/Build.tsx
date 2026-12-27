import { build } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Spot, Reveal } from "@/components/ui/Motion";
import { Icon } from "@/components/ui/Icons";

// 12-col bento: 7/5 then 5/7
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export default function Build() {
  return (
    <section id="build" aria-labelledby="build-h" className="section">
      <div className="wrap">
        <SectionHead n="01" id="build-h" title={build.title} intro={build.intro} />
        <div className="grid12 gap-y-4 md:gap-y-6">
          {build.cards.map((c, i) => (
            <Reveal key={c.id} delay={(i % 2) * 0.1} className={`col-span-12 ${spans[i]}`}>
              <Spot as="article" className="flex h-full min-h-[22rem] flex-col justify-between p-7 md:p-10">
                <div className="flex items-start justify-between text-accent">
                  <Icon name={c.icon} />
                  <span className="label">0{i + 1}</span>
                </div>
                <div className="mt-12">
                  <p className="label mb-3">{c.title}</p>
                  <h3 className="display h-md max-w-[20ch]">{c.outcome}</h3>
                  <p className="mt-4 max-w-[44ch] text-muted">{c.detail}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.tech.map((t) => (
                      <li key={t} className="label rounded-full border border-line px-3 py-1">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a href={c.example} className="link-u mt-6 inline-block py-2 text-sm text-accent">
                    See an example →
                  </a>
                </div>
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
