import { isTodo } from "../../../content/site";

/** Renders plain text, but any "TODO…" string becomes a loud placeholder. */
export function T({ children }: { children?: string | null }) {
  if (!children) return null;
  if (isTodo(children)) return <span className="todo">{children}</span>;
  // Mixed strings: split off a trailing TODO sentence.
  const i = children.indexOf("TODO");
  if (i > 0)
    return (
      <>
        {children.slice(0, i)}
        <span className="todo">{children.slice(i)}</span>
      </>
    );
  return <>{children}</>;
}
