import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

// Default social share image for every page (1200×630).
export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#14213d";
const CORAL = "#e85d4a";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: NAVY,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40 }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <path d="M32 3C19.8 3 10 12.6 10 24.6 10 40.4 32 61 32 61S54 40.4 54 24.6C54 12.6 44.2 3 32 3Z" fill="#fff" />
            <path d="M32 12.5 43 24h-6.6v11.5h-8.8V24H21Z" fill={NAVY} />
          </svg>
          <span>
            Near<span style={{ color: CORAL }}>Lift</span>
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 900, letterSpacing: -2 }}>Grow with the customers near you.</div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,.75)", maxWidth: 900 }}>
            Free local market reports, ad plans and marketing ideas for small businesses.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["Market report", "Google & Instagram ads", "Websites"].map((label) => (
            <div key={label} style={{ display: "flex", background: "#fff", color: NAVY, borderRadius: 999, padding: "10px 22px", fontSize: 24 }}>
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
