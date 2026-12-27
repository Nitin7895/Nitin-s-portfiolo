import Image from "next/image";
import { about } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { T } from "@/components/ui/Todo";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-h" className="section">
      <div className="wrap">
        <SectionHead n="08" id="about-h" title={about.title} />
        <div className="grid12 gap-y-10">
          <Reveal className="col-span-12 space-y-6 text-xl md:col-span-7 md:text-2xl md:leading-[1.5]">
            {about.paragraphs.map((p, i) => (
              <p key={i}>
                <T>{p}</T>
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="col-span-12 md:col-span-4 md:col-start-9">
            <Image
              src={about.portrait}
              alt="Nitin Mishra"
              width={1024}
              height={1024}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="card aspect-[4/5] h-auto w-full object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
