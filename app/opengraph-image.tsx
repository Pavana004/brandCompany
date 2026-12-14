import { ImageResponse } from "next/og";

export const alt = "STORY FRAMES STUDIO X";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090B",
          padding: 72,
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", color: "#C89B3C", fontSize: 26, letterSpacing: 8, fontWeight: 700 }}>
          STORY FRAMES STUDIO X
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 86, fontWeight: 800, lineHeight: 1.02 }}>
          <div style={{ display: "flex" }}>WE BUILD BRANDS.</div>
          <div style={{ display: "flex", color: "#C89B3C" }}>WE CREATE EXPERIENCES.</div>
          <div style={{ display: "flex" }}>WE TELL STORIES.</div>
        </div>
        <div style={{ display: "flex", height: 6, width: 220, background: "#00D9FF" }} />
      </div>
    ),
    size,
  );
}
