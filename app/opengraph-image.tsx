import { ImageResponse } from "next/og";

export const alt = "CAPL sustainable ethanol manufacturing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #003D2B, #006B3F 58%, #8FB339)"
        }}
      >
        <div style={{ color: "#EEF6DC", fontSize: 28, letterSpacing: 4 }}>CAPL</div>
        <div style={{ color: "white", fontSize: 78, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>
          Powering a Greener Tomorrow
        </div>
        <div style={{ color: "#F3F8EF", fontSize: 30, marginTop: 24 }}>
          Sustainable ethanol, biofuel innovation, and green manufacturing.
        </div>
      </div>
    ),
    size
  );
}
