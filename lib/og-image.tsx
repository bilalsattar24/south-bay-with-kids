import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

type OgImageInput = {
  kicker?: string;
  title: string;
  footer?: string;
};

export function ogImageResponse({
  kicker = "South Bay with Kids",
  title,
  footer = "Torrance and the South Bay, Los Angeles",
}: OgImageInput) {
  const titleSize = title.length > 70 ? 52 : title.length > 48 ? 60 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f7f1e8",
          color: "#2c241c",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", width: "72px", height: "72px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "999px",
                backgroundColor: "#c45c3e",
              }}
            />
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "999px",
                backgroundColor: "#e8c4b4",
                marginLeft: "-16px",
                marginTop: "28px",
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#c45c3e" }}>{kicker}</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: titleSize,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: "980px",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#5c5146" }}>{footer}</div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
