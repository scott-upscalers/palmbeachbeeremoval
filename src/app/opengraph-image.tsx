import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BUSINESS } from "@/content/business";

export const alt = `${BUSINESS.name}: 24/7 live bee removal in Palm Beach County`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public", BUSINESS.logo));
const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 60px 0 80px",
          background: "linear-gradient(160deg, #10331f, #1F7A4D)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 620 }}>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: "#F2A900", letterSpacing: 3 }}>
            24/7 · ALL OF PALM BEACH COUNTY
          </div>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 900, marginTop: 20, lineHeight: 1.05 }}>
            {BUSINESS.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 24, color: "rgba(255,255,255,.9)" }}>
            Live honey bee removal. No spraying.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              background: "#F2A900",
              color: "#1B1B1B",
              fontSize: 38,
              fontWeight: 900,
              padding: "16px 34px",
              borderRadius: 999,
              alignSelf: "flex-start",
            }}
          >
            {BUSINESS.phone}
          </div>
        </div>
        <img src={logoSrc} width={420} height={420} alt="" />
      </div>
    ),
    size,
  );
}
