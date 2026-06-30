import { ImageResponse } from "next/og";

export const alt = "Savoria — Trattoria al Fuoco, Brooklyn";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F4E9CF",
          position: "relative",
          fontFamily: "serif",
          border: "16px solid #2B2420",
        }}
      >
        {/* Top color stripe */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 12,
            backgroundColor: "#C1502E",
          }}
        />

        {/* Bottom color stripe */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 12,
            backgroundColor: "#C1502E",
          }}
        />

        {/* Corner dots — vintage ticket feel */}
        {[
          { top: 28, left: 28 },
          { top: 28, right: 28 },
          { bottom: 28, left: 28 },
          { bottom: 28, right: 28 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: "#C1502E",
              ...pos,
            }}
          />
        ))}

        {/* Eyebrow */}
        <p
          style={{
            fontSize: 22,
            letterSpacing: "0.3em",
            color: "#2B2420",
            marginBottom: 12,
            textTransform: "uppercase",
          }}
        >
          BROOKLYN · EST. MMXXI
        </p>

        {/* Wordmark */}
        <h1
          style={{
            fontSize: 160,
            color: "#2B2420",
            lineHeight: 1,
            margin: 0,
            fontWeight: 400,
          }}
        >
          Savoria
        </h1>

        {/* Tagline */}
        <div
          style={{
            marginTop: 24,
            padding: "12px 32px",
            border: "3px solid #8C1F28",
            color: "#8C1F28",
            fontSize: 26,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Trattoria al Fuoco · Reserve a Table
        </div>
      </div>
    ),
    { ...size }
  );
}
