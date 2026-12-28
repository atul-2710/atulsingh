import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#020b1d",
      }}
    >
      <svg width="135" height="135" viewBox="0 0 64 64">
        <path d="M32 12 14 52h9l3.5-9h11L41 52h9L32 12zm0 17 4 10h-8l4-10z" fill="#7ff0ff" />
      </svg>
    </div>,
    size,
  );
}
