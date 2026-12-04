import { ImageResponse } from "next/og";

export const alt = "Nitin Mishra, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0A0A0B",
          color: "#F4F1EA",
          fontFamily: "Georgia, serif",
          border: "1px solid rgba(244,241,234,0.12)",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 6, color: "#C8A96A", fontFamily: "monospace" }}>NM · GURGAON, INDIA</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, lineHeight: 1, letterSpacing: -4 }}>Nitin Mishra</div>
          <div style={{ fontSize: 56, color: "#C8A96A", marginTop: 12, fontStyle: "italic" }}>Full-stack developer</div>
        </div>
        <div style={{ fontSize: 26, color: "rgba(244,241,234,0.64)", fontFamily: "sans-serif" }}>
          Web apps · AI voice agents · Automations · Websites
        </div>
      </div>
    ),
    size
  );
}
