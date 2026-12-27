import { about } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="section">
      <div className="wrap">
        <SectionHead n="08" id="about-h" title={about.title} />
        <div className="grid12 gap-y-12">
          <Reveal className="col-span-12 space-y-6 text-xl md:col-span-7 md:text-2xl md:leading-[1.5]">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="col-span-12 md:col-span-4 md:col-start-9">
            <dl>
              {about.facts.map((f) => (
                <div key={f.label} className="hair py-5">
                  <dt className="label">{f.label}</dt>
                  <dd className="mt-2">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
