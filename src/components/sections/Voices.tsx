import { testimonials } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { VideoPlayer } from "@/components/ui/VideoPlayer";

export default function Voices() {
  return (
    <section id="voices" aria-labelledby="voices-h" className="section">
      <div className="wrap">
        <SectionHead n="07" id="voices-h" title={testimonials.title} intro={testimonials.intro} />
        <div className="space-y-20">
          {testimonials.items.map((t) => (
            <Reveal key={t.role}>
              <figure className="hair grid12 items-center gap-y-8 pt-10">
                <div className="col-span-12 md:col-span-4">
                  <VideoPlayer
                    video={t.video}
                    label={`Video testimonial from ${t.name ?? t.role}`}
                    className="mx-auto max-h-[70vh] object-contain"
                  />
                </div>
                <div className="col-span-12 md:col-span-7 md:col-start-6">
                  <blockquote className="display text-[clamp(1.6rem,2.8vw,2.6rem)] !leading-[1.15]">
                    <span aria-hidden className="text-accent">“</span>
                    {t.quote}
                    <span aria-hidden className="text-accent">”</span>
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    {t.name && <p className="text-base">{t.name}</p>}
                    <p className="text-muted">{t.role}</p>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
