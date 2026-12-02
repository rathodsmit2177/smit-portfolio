import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#09090c",
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(212,255,63,0.25), transparent 45%), radial-gradient(circle at 0% 100%, rgba(139,92,246,0.25), transparent 45%)",
        color: "#f2f2f5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 36,
            background: "#d4ff3f",
            color: "#0b0d02",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          SR
        </div>
        <div style={{ fontSize: 28, color: "#9a9aa8" }}>{profile.location}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -3 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 48, color: "#d4ff3f", marginTop: 8 }}>
          {profile.role}
        </div>
        <div style={{ fontSize: 30, color: "#9a9aa8", marginTop: 28 }}>
          React · Next.js · TypeScript · Tailwind CSS
        </div>
      </div>
    </div>,
    size,
  );
}
