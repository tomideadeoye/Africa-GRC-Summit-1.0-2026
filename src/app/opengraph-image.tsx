import { ImageResponse } from "next/og";
import { EVENT, SITE } from "@/lib/seo";

/**
 * 1200×630 social card, generated at request time — the replacement for the 1080×720
 * /og-image.jpg that was ALSO pointing at the .vercel.app host.
 *
 * File-convention metadata: Next emits the correct absolute <meta og:image> and
 * <meta twitter:image> automatically, using metadataBase. Do not also hard-code an image in
 * layout's openGraph object — two sources of truth for one tag is how the wrong host survived.
 */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.title} — ${SITE.tagline}`;

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #031a36 0%, #062a4f 55%, #031a36 100%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 12, height: 96, background: "#ffd07e" }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#ffd07e", fontSize: 26, letterSpacing: 8, fontWeight: 700 }}>
              AFRICA
            </div>
            <div style={{ color: "#ffffff", fontSize: 74, fontWeight: 800, letterSpacing: -1 }}>
              GRC SUMMIT 1.0
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#ffffff", fontSize: 40, fontWeight: 600, lineHeight: 1.2 }}>
            The Future of GRC: Intelligent. Integrated. Insight-Driven.
          </div>
          <div style={{ display: "flex", gap: 28, color: "#ffd07e", fontSize: 26 }}>
            <span>21–22 October 2026</span>
            <span style={{ color: "rgba(255,255,255,0.35)" }}>|</span>
            <span>
              {EVENT.venue.name}, {EVENT.venue.locality}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 24 }}>
            {SITE.legalName}
          </div>
          <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 24 }}>africagrcsummit.com</div>
        </div>
      </div>
    ),
    size,
  );
}
