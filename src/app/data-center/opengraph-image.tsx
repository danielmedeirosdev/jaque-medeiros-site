import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { dataCenter } from "@/content/dataCenter";

export const alt = dataCenter.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const dir = path.join(process.cwd(), "src/app/data-center/fonts");
  const [black, bold] = await Promise.all([
    readFile(path.join(dir, "archivo-900.ttf")),
    readFile(path.join(dir, "archivo-700.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(120deg, #9F0010 0%, #E30613 55%, #FF3A3A 100%)",
          color: "#FFFFFF",
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 18, height: 18, background: "#F5C518" }} />
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#F5C518",
            }}
          >
            {dataCenter.kicker}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 86,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: -3,
            maxWidth: 1000,
          }}
        >
          {dataCenter.title}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              background: "#FFFFFF",
              color: "#0A0A0A",
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 2,
              textTransform: "uppercase",
              padding: "18px 30px",
              boxShadow: "inset 0 -6px 0 #F5C518",
            }}
          >
            Assine a manifestação
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.8 }}>
            <div style={{ fontSize: 72, fontWeight: 900, letterSpacing: -5 }}>JAQUE</div>
            <div
              style={{
                alignSelf: "flex-end",
                marginTop: 8,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 5,
              }}
            >
              MEDEIROS
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: black, weight: 900, style: "normal" },
        { name: "Archivo", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
