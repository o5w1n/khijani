import { ImageResponse } from "next/og";
import { SITE_TITLE } from "@/lib/site";

export const alt = SITE_TITLE;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

// Link-preview card (WhatsApp, LinkedIn, X). Brand colours from globals.css.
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
          background: "#f7f3ea",
          padding: "72px 80px",
          borderTop: "16px solid #1a6b3c",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            color: "#a15231",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          Khijani Africa
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, lineHeight: 1.08, color: "#181c18", fontWeight: 700 }}>
            Structured critical thinking for African classrooms.
          </div>
          <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.35, color: "#43493f" }}>
            Real African dilemmas, Cascade Games, and the 6-dimension Khijani Index.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#1a6b3c", fontWeight: 600 }}>
          khijani.africa
        </div>
      </div>
    ),
    size
  );
}
