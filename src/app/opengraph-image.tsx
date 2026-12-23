import { ImageResponse } from "next/og";

export const alt = "L & N Tech: PLC programming, robotics and machine troubleshooting";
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
          background: "#0F1E26",
          color: "#E6EEF0",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ border: "4px solid #E6EEF0", padding: "6px 14px", fontSize: 34, fontWeight: 700 }}>L&N</div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>Tech</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02 }}>We program the machines</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, color: "#FF7A33" }}>that run your plant.</div>
        </div>
        <div style={{ fontSize: 30, color: "#97AAB3" }}>PLC programming · Robotics · Machine troubleshooting · Software</div>
      </div>
    ),
    size
  );
}
