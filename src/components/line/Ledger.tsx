import { about, howIWork, skills, workflows } from "../../../content/site";

/** The printed back pages: workflows, process, skills and about. */
export default function Ledger() {
  return (
    <>
      <section id="workflows" aria-labelledby="wf-h" className="sec">
        <h2 id="wf-h" className="display h-lg sec-title">
          {workflows.title}
        </h2>
        {workflows.items.map((w) => (
          <details key={w.name} className="entry">
            <summary className="row">
              <span className="display h-md">{w.name}</span>
              <span className="soft">{w.impact}</span>
              <span className="plus" aria-hidden>
                +
              </span>
            </summary>
            <div className="entry-body">
              <p>{w.body}</p>
              <p className="soft">What it taught me: {w.lesson}</p>
              <p className="small">{w.tools.join(", ")}</p>
            </div>
          </details>
        ))}
        <h3 className="small building">{workflows.buildingTitle}</h3>
        {workflows.building.map((b) => (
          <div key={b.name} className="row">
            <span className="display h-md">{b.name}</span>
            <span className="soft">{b.body}</span>
            <span className="small">{b.status}</span>
          </div>
        ))}
      </section>

      <section id="process" aria-labelledby="process-h" className="sec">
        <h2 id="process-h" className="display h-lg sec-title">
          {howIWork.title}
        </h2>
        <ol className="steps">
          {howIWork.steps.map((s) => (
            <li key={s.n}>
              <p className="small">{s.time}</p>
              <h3 className="display h-md">{s.title}</h3>
              <p>{s.body}</p>
              <p className="soft">{s.get}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" aria-labelledby="skills-h" className="sec">
        <h2 id="skills-h" className="display h-lg sec-title">
          {skills.title}
        </h2>
        <dl>
          {skills.groups.map((g) => (
            <div key={g.name} className="row index-row">
              <dt className="small">{g.name}</dt>
              <dd className="display">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" aria-labelledby="about-h" className="sec about">
        <h2 id="about-h" className="display h-lg sec-title">
          {about.title}
        </h2>
        <div className="about-grid">
          <div>
            {about.paragraphs.map((p) => (
              <p key={p} className="display lead">
                {p}
              </p>
            ))}
          </div>
          <dl>
            {about.facts.map((f) => (
              <div key={f.label} className="fact">
                <dt className="small">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
