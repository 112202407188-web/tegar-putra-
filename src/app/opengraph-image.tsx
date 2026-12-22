import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tegar Putra Setiawan — Content Creator Freelance & Mahasiswa S1 Sistem Informasi, Semarang";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Literal paths so the build can trace exactly these files (see Next docs: opengraph-image).
const portrait = await readFile(join(process.cwd(), "public/images/portrait.png"), "base64");
const portraitSrc = `data:image/png;base64,${portrait}`;
const mona = await readFile(join(process.cwd(), "src/assets/og-fonts/MonaSans-ExtraBold.ttf"));
const caslon = await readFile(join(process.cwd(), "src/assets/og-fonts/LibreCaslonDisplay-Regular.ttf"));

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#282C20",
          color: "#F4F4ED",
          padding: "60px 72px",
          fontFamily: "Mona Sans",
        }}
      >
        {/* Cut-out portrait, anchored to the bottom-right edge (613 × 956 source). */}
        <img
          src={portraitSrc}
          alt=""
          width={390}
          height={608}
          style={{ position: "absolute", right: 70, bottom: -40 }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720 }}>
          <span style={{ fontSize: 20, letterSpacing: 0.5, color: "#B4B8A5" }}>
            CONTENT CREATOR FREELANCE · SEMARANG
          </span>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 118, lineHeight: 0.86, letterSpacing: -4.5 }}>TEGAR PUTRA</div>
            <div
              style={{
                fontSize: 118,
                lineHeight: 0.92,
                letterSpacing: -2,
                fontFamily: "Libre Caslon Display",
                color: "#B2C73A",
              }}
            >
              SETIAWAN
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span
              style={{
                fontSize: 20,
                background: "#D2FF00",
                color: "#282C20",
                padding: "14px 22px",
                borderRadius: 8,
              }}
            >
              AJUKAN KOLABORASI
            </span>
            <span style={{ fontSize: 18, color: "#B4B8A5" }}>S1 SISTEM INFORMASI — UDINUS</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Mona Sans", data: mona, weight: 800, style: "normal" },
        { name: "Libre Caslon Display", data: caslon, weight: 400, style: "normal" },
      ],
    },
  );
}
