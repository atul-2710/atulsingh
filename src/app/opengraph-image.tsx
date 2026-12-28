import { ImageResponse } from "next/og";

export const alt = "Atul Singh - Personal Portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "linear-gradient(180deg, #4b7aab 0%, #0a1c3a 55%, #020b1d 100%)",
        color: "#f4fbff",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 4,
          color: "#7ff0ff",
        }}
      >
        ATUL ECOSYSTEM / PUBLIC IDENTITY
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 700,
            letterSpacing: -5,
          }}
        >
          Atul Singh.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "#a3cbeb",
          }}
        >
          Learning. Building. Becoming.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #52677e",
          paddingTop: 24,
          fontSize: 22,
          color: "#a3cbeb",
        }}
      >
        <span>atulsingh.xyz</span>
        <span>Engineering / Technology / Curiosity</span>
      </div>
    </div>,
    size,
  );
}
