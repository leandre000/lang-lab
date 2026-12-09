import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";
import { rcilContent } from "@/lib/content";

export const alt = `${siteConfig.orgShort} — ${siteConfig.tagline}`;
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
          backgroundColor: "#17202A",
          color: "#FAF9F5",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "999px",
              backgroundColor: "#117A73",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "20px",
              color: "#FFFFFF",
            }}
          >
            R
          </div>
          <span style={{ fontSize: "26px", fontWeight: 700 }}>{siteConfig.orgShort}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "940px" }}>
          <div style={{ fontSize: "62px", fontWeight: 700, lineHeight: 1.08 }}>
            {rcilContent.hero.h1}
          </div>
          <div style={{ fontSize: "24px", color: "#FAF9F5", opacity: 0.8, lineHeight: 1.45 }}>
            {rcilContent.hero.sub}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#F0A63C",
          }}
        >
          <span>{siteConfig.orgName}</span>
          <span>{siteConfig.location}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
