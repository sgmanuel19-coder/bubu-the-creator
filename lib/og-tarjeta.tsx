import { ImageResponse } from "next/og";

// Tarjeta que se ve al compartir una página (WhatsApp, LinkedIn, Meta).
// Misma línea gráfica que /servicios/opengraph-image, con el título de cada
// página. Sin assets externos: se genera en el build.
export const OG_SIZE = { width: 1200, height: 630 };

function corta(texto: string, max: number) {
  const t = texto.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const recorte = t.slice(0, max);
  // Mejor cortar al final de una frase o de un dato («·») que a media frase.
  const fin = Math.max(recorte.lastIndexOf(". "), recorte.lastIndexOf(" · "));
  if (fin > max * 0.4) return recorte.slice(0, fin).trim() + (recorte[fin] === "." ? "." : "");
  return recorte.slice(0, recorte.lastIndexOf(" ")).replace(/[,;:·.\s]+$/, "") + "…";
}

export function tarjetaOg({
  eyebrow,
  titulo,
  bajada,
  ruta,
  cta,
}: {
  eyebrow: string;
  titulo: string;
  bajada?: string;
  ruta: string;
  cta: string;
}) {
  const t = corta(titulo, 90);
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
          background: "linear-gradient(135deg, #0D0C08 55%, #0A1E3C 100%)",
          color: "#F4F0DE",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#8A8570", textTransform: "uppercase" }}>
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 36,
              fontSize: t.length > 60 ? 52 : 60,
              fontWeight: 700,
              lineHeight: 1.15,
              maxWidth: 1040,
            }}
          >
            {t}
          </div>
          {bajada ? (
            <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.35, color: "#C9C4AE", maxWidth: 980 }}>
              {corta(bajada, 150)}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#9E9882" }}>{ruta}</div>
          <div
            style={{
              display: "flex",
              padding: "18px 36px",
              borderRadius: 16,
              background: "#1A80FF",
              color: "#FFFFFF",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {cta}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
