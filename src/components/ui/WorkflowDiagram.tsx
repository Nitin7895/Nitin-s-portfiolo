import { T } from "./Todo";
import { todo } from "../../../content/site";

/** Illustrative workflow diagram. Replace nodes with the real architecture of the project. */
export function WorkflowDiagram() {
  const nodes = [
    { x: 20, label: "Trigger", sub: "form · call · message" },
    { x: 215, label: "n8n workflow", sub: "routing + logic" },
    { x: 410, label: "OpenAI", sub: "understand + reply" },
    { x: 605, label: "Your systems", sub: "CRM · calendar · inbox" },
  ];
  return (
    <figure>
      <svg viewBox="0 0 800 150" className="w-full" role="img" aria-label="Illustrative workflow: trigger, n8n workflow, OpenAI, your systems">
        <defs>
          <marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 6 4 0 8" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          </marker>
        </defs>
        {nodes.map((n, i) => (
          <g key={n.label}>
            <rect x={n.x} y="35" width="175" height="80" rx="14" fill="var(--bg2)" stroke="var(--line)" />
            <text x={n.x + 87.5} y="73" textAnchor="middle" fill="var(--fg)" fontSize="17" fontFamily="var(--font-serif)">
              {n.label}
            </text>
            <text x={n.x + 87.5} y="95" textAnchor="middle" fill="var(--muted)" fontSize="10.5" fontFamily="var(--font-mono)">
              {n.sub}
            </text>
            {i < nodes.length - 1 && (
              <path d={`M${n.x + 178} 75 H${n.x + 213}`} stroke="var(--accent)" strokeWidth="1.2" markerEnd="url(#ar)" />
            )}
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm">
        <T>{todo("illustrative layout only. Replace with the real architecture of your AI/automation project")}</T>
      </figcaption>
    </figure>
  );
}
