import { ImageResponse } from "next/og";

export const alt = "Kelvin Motari Maeri | IT & Systems Operations | Cybersecurity & SOC";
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
          padding: "80px",
          background: "linear-gradient(135deg, #0a0f1c 0%, #0c2a3d 100%)",
          color: "#e5e7eb",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            color: "#22d3ee",
          }}
        >
          IT · NETWORK ADMINISTRATION · CYBERSECURITY
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 96,
            fontWeight: 700,
            color: "#ffffff",
          }}
        >
          Kelvin Motari Maeri
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 38,
            color: "#9ca3af",
          }}
        >
          Keeping systems secure and connected.
        </div>
      </div>
    ),
    { ...size },
  );
}