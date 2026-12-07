import { ImageResponse } from "next/og";

export const alt =
  "South Bay with Kids — a free weekly email of what's happening for kids near Torrance and the South Bay, in your inbox before the weekend.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SubscribeOpenGraphImage() {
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
          <div style={{ display: "flex", fontSize: 32, color: "#c45c3e" }}>
            South Bay with Kids
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: "980px",
          }}
        >
          What&apos;s happening for kids near Torrance and the South Bay
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#5c5146" }}>
          A free weekly email, in your inbox before the weekend.
        </div>
      </div>
    ),
    { ...size },
  );
}
