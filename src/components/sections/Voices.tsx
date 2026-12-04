import { testimonials } from "../../../content/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Motion";
import { T } from "@/components/ui/Todo";

export default function Voices() {
  return (
    <section id="voices" aria-labelledby="voices-h" className="section">
      <div className="wrap">
        <SectionHead n="06" id="voices-h" title={testimonials.title} />
        <div className="space-y-16">
          {testimonials.items.map((t, i) => (
            <Reveal key={i}>
              <figure className="hair grid12 gap-y-6 pt-10">
                <blockquote className="display col-span-12 text-[clamp(1.75rem,3.6vw,3.25rem)] !leading-[1.1] md:col-span-9">
                  <span aria-hidden className="text-accent">“</span>
                  <T>{t.quote}</T>
                  <span aria-hidden className="text-accent">”</span>
                </blockquote>
                <figcaption className="col-span-12 text-sm md:col-span-3">
                  <p className="text-base">{t.name}</p>
                  <p className="text-muted">
                    {t.role}
                    {t.company ? `, ${t.company}` : ""}
                  </p>
                  {t.video && (
                    <p className="mt-3">
                      <span className="label mr-2">Video</span>
                      <T>{t.video}</T>
                    </p>
                  )}
                  {!t.confirmed && (
                    <p className="mt-3">
                      <T>TODO: show only after you confirm this testimonial</T>
                    </p>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
