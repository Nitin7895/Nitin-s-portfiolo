import { skills } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { T } from "@/components/ui/Todo";

export default function Skills() {
  const real = skills.groups.flatMap((g) => g.items).filter((i) => !i.startsWith("TODO"));
  const loop = [...real, ...real];
  return (
    <section id="skills" aria-labelledby="skills-h" className="section overflow-hidden">
      <div className="wrap">
        <SectionHead n="06" id="skills-h" title={skills.title} intro={skills.intro} />
        <div className="grid12 gap-y-10">
          {skills.groups.map((g, i) => (
            <Reveal key={g.name} delay={0.05 * i} className="col-span-12 sm:col-span-6 md:col-span-4">
              <div className="hair pt-5">
                <h3 className="label mb-4">{g.name}</h3>
                <ul className="space-y-1 text-xl">
                  {g.items.map((it) => (
                    <li key={it}>
                      <T>{it}</T>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="hair mt-20 border-b py-6" aria-hidden>
        <div className="marquee-track">
          {loop.map((s, i) => (
            <span key={i} className="display mx-8 whitespace-nowrap text-5xl text-muted md:text-7xl">
              {s} <span className="text-accent">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
