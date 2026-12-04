import { Reveal } from "./Motion";
import { MaskLines } from "./Motion";

export function SectionHead({
  n,
  title,
  intro,
  id,
}: {
  n: string;
  title: string;
  intro?: string;
  id?: string;
}) {
  return (
    <div className="grid12 mb-16 items-end gap-y-6 md:mb-24">
      <div className="col-span-12 md:col-span-3" aria-hidden>
        <span className="num">{n}</span>
      </div>
      <div className="col-span-12 md:col-span-9">
        <h2 id={id} className="display h-lg">
          <MaskLines lines={[title]} inView />
        </h2>
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[52ch] text-lg text-muted">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
