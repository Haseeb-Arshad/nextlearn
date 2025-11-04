// app/opengraph-image.tsx
// Dynamic Open Graph image that previews when sharing links. This runs at the
// edge by default and is cached aggressively by the platform CDN.

import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const title = "NextLearn — App Router Guide";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "white",
          padding: "64px",
          fontSize: 56,
        }}
      >
        <div style={{ opacity: 0.7, fontSize: 24 }}>nextlearn.dev</div>
        <div style={{ fontWeight: 700 }}>{title}</div>
        <div style={{ opacity: 0.7, fontSize: 28, marginTop: 8 }}>
          Caching • ISR • Parallel Routes • Metadata
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
