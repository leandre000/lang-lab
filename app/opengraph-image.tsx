import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const alt = `${siteConfig.orgName} — ${siteConfig.tagline}`;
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
          backgroundColor: "#FAF8F3",
          color: "#0B2239",
          padding: "72px 84px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "999px",
              background: "linear-gradient(90deg, #3DBA8A, #00A88F, #0085A8, #0070C0)",
            }}
          />
          <span style={{ fontSize: "28px", fontWeight: 600 }}>{siteConfig.orgName}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div style={{ fontSize: "66px", fontWeight: 700, lineHeight: 1.08 }}>
            Learn to argue. Learn to write. Own your thesis.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#5B6B7B",
              fontFamily: "sans-serif",
              lineHeight: 1.45,
            }}
          >
            {siteConfig.hero.subheadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E6E1D6",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "20px",
            color: "#0085A8",
          }}
        >
          <span>{siteConfig.trustLine}</span>
          <span>{siteConfig.tagline}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
