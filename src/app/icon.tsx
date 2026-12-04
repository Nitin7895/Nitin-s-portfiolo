import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0B",
          color: "#C8A96A",
          fontSize: 34,
          fontFamily: "Georgia, serif",
          borderRadius: 14,
          border: "2px solid #C8A96A",
        }}
      >
        NM
      </div>
    ),
    size
  );
}
