import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/portfolio-data";

export const runtime = "edge";
export const alt = `${PROFILE.fullName} — ${PROFILE.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#0A0A0B",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>{PROFILE.location}</span>
          <span>{PROFILE.githubHandle}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {PROFILE.fullName}
          </div>
          <div style={{ fontSize: 30, color: "#A1A1AA" }}>
            {PROFILE.title} · {PROFILE.specialty}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            fontSize: 20,
            color: "#71717A",
            borderTop: "1px solid #232327",
            paddingTop: 28,
          }}
        >
          <span>TypeScript</span>
          <span>·</span>
          <span>React &amp; Next.js</span>
          <span>·</span>
          <span>Java &amp; Python</span>
          <span>·</span>
          <span>Applied AI &amp; IoT</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
