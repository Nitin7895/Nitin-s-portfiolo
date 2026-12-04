const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Icon({ name }: { name: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden {...p}>
      {name === "layers" && (
        <>
          <path d="M20 6 5 14l15 8 15-8z" />
          <path d="m5 20 15 8 15-8" />
          <path d="m5 26 15 8 15-8" />
        </>
      )}
      {name === "wave" && (
        <>
          <path d="M6 20v0M12 14v12M18 8v24M24 12v16M30 16v8M35 20v0" />
        </>
      )}
      {name === "flow" && (
        <>
          <rect x="4" y="6" width="12" height="9" rx="2" />
          <rect x="24" y="25" width="12" height="9" rx="2" />
          <path d="M10 15v6a4 4 0 0 0 4 4h10" />
          <path d="m21 22 3 3-3 3" />
        </>
      )}
      {name === "window" && (
        <>
          <rect x="4" y="7" width="32" height="26" rx="3" />
          <path d="M4 14h32M9 10.5h0M13 10.5h0" />
          <path d="m14 25 4-4 4 3 5-6" />
        </>
      )}
    </svg>
  );
}
