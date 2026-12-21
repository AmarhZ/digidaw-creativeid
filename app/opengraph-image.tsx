import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "DIGIDAW Creative ID - Jasa Website dan Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const owl = await readFile(join(process.cwd(), "app", "owl-white.png"));
  const src = `data:image/png;base64,${owl.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0a0a0a", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={96} height={108} alt="" />
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: 4 }}>DIGIDAW</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>Website dan software yang membuat bisnis Anda tumbuh.</div>
          <div style={{ fontSize: 30, color: "#c9c9c3" }}>Website · Web App · Mobile App · Software Kustom</div>
        </div>
        <div style={{ display: "flex", height: 10, width: "100%", background: "#ffc21a" }} />
      </div>
    ),
    size,
  );
}
