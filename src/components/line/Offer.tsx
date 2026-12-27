import { build } from "../../../content/site";

export default function Offer() {
  return (
    <section id="build" aria-labelledby="build-h" className="sec">
      <h2 id="build-h" className="display h-lg sec-title">
        {build.title}
      </h2>
      <ol>
        {build.cards.map((c, i) => (
          <li key={c.id} id={`build-${c.id}`} className="row offer">
            <span className="numeral">{["i", "ii", "iii", "iv"][i]}</span>
            <div>
              <p className="small">{c.title}</p>
              <h3 className="display h-md">{c.outcome}</h3>
            </div>
            <div>
              <p className="soft">{c.detail}</p>
              <p className="small">{c.tech.join(", ")}</p>
              <a href={c.example} className="a">
                See an example
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
