/** Simple left-to-right architecture diagram drawn from the project's real steps. */
export function WorkflowDiagram({ nodes }: { nodes: { label: string; sub: string }[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center" aria-label="Workflow steps">
      {nodes.map((n, i) => (
        <li key={n.label} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
          <div className="w-full flex-1 rounded-2xl border border-line bg-bg2 px-4 py-5 text-center">
            <p className="display text-2xl">{n.label}</p>
            <p className="label mt-2">{n.sub}</p>
          </div>
          {i < nodes.length - 1 && (
            <span aria-hidden className="rotate-90 text-accent md:rotate-0">→</span>
          )}
        </li>
      ))}
    </ol>
  );
}
