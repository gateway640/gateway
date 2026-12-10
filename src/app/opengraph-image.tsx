import { ImageResponse } from "next/og";

export const alt =
  "Gateway Webs — Website Development, Mobile Apps, Custom Software & Global SEO Agency";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(155deg, #0058BA 0%, #0E7BE0 45%, #34B3F7 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#D4FA4B",
                color: "#0D0F12",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "24px",
              }}
            >
              GW
            </div>
            <span style={{ fontSize: "30px", fontWeight: 700 }}>
              Gateway Webs
            </span>
          </div>
          <div
            style={{
              background: "#D4FA4B",
              color: "#0D0F12",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            10+ YEARS • 150+ PROJECTS • 4.9/5
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "980px",
            }}
          >
            Building the future with web, apps, software &amp; SEO
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "rgba(255,255,255,0.88)",
              maxWidth: "880px",
            }}
          >
            Next.js Web Development • Android &amp; iOS Mobile Apps • Custom
            CRM/ERP Software • Global &amp; Local SEO
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          <span>Visakhapatnam • Srikakulam • Kakinada • Hyderabad • Global</span>
          <span style={{ color: "#D4FA4B", fontWeight: 700 }}>
            gatewaywebs.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
