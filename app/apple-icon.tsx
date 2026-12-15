import { readFileSync } from "node:fs";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const logo = "data:image/png;base64," + readFileSync("public/logo-blanc.png").toString("base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          // Brand black background to match new logo
          background: "#000000",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
        }}
      >
        <img
          src={logo}
          alt="smarterlogicweb"
          width={144}
          height={144}
          style={{
            width: "70%",
            height: "70%",
            objectFit: "contain",
          }}
        />
      </div>
    ),
    { ...size }
  );
}