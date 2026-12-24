import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Kaike Maciel — Assistente de IA na ClearIT. Pode mexer em tudo.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (WhatsApp, LinkedIn...): o adesivo na mesa + as etiquetas. */
export default async function OpengraphImage() {
  const avatar = await readFile(join(process.cwd(), "public/kaike-avatar.png"));
  const src = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "#d8cdb6",
        }}
      >
        <img src={src} width={380} height={380} alt="" style={{ transform: "rotate(-6deg)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
          <div
            style={{
              display: "flex",
              background: "#1e1d1b",
              color: "#f6f1e6",
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: 10,
              padding: "10px 26px",
              transform: "rotate(-1.5deg)",
            }}
          >
            KAIKE MACIEL
          </div>
          <div
            style={{
              display: "flex",
              background: "#c8102e",
              color: "#f6f1e6",
              fontSize: 30,
              letterSpacing: 4,
              padding: "6px 18px",
              transform: "rotate(1deg)",
            }}
          >
            assistente de IA · ClearIT
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#1e1d1b" }}>
            pode mexer em tudo. sério.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
