import { ImageResponse } from "next/og";
import { BUSINESS } from "@/lib/constants";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0A2940",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#C6A34A",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          {BUSINESS.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "60px", fontWeight: 700, lineHeight: 1.12 }}>
            Your Future Begins with the Right Guidance.
          </div>
          <div style={{ display: "flex", fontSize: "26px", color: "#E4E0D5" }}>
            {`${BUSINESS.tagline} • ${BUSINESS.serviceArea}`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #12613F",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#C6A34A",
          }}
        >
          <span>{BUSINESS.secondaryLine}</span>
          <span style={{ color: "#FFFFFF" }}>{BUSINESS.phoneDisplay}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
