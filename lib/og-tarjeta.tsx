import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Tarjeta que se ve al compartir una página (WhatsApp, LinkedIn, Meta).
// Misma línea gráfica que /servicios/opengraph-image, con el título de cada
// página, el logo y las letras de la marca (Montserrat, Inter y Poppins, las
// mismas del sitio). Todo sale de lib/og-letras: se genera en el build.
export const OG_SIZE = { width: 1200, height: 630 };

const recurso = (n: string) => readFileSync(join(process.cwd(), "lib/og-letras", n));

function corta(texto: string, max: number) {
  const t = texto.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const recorte = t.slice(0, max);
  // Mejor cortar al final de una frase o de un dato («·») que a media frase.
  const fin = Math.max(recorte.lastIndexOf(". "), recorte.lastIndexOf(" · "));
  if (fin > max * 0.25) return recorte.slice(0, fin).trim() + (recorte[fin] === "." ? "." : "");
  // Si no entra ni una frase, cortar en una coma o dos puntos antes que con «…».
  const pausa = Math.max(recorte.lastIndexOf(", "), recorte.lastIndexOf(": "));
  if (pausa > max * 0.25) return recorte.slice(0, pausa).trim();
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
  const flecha = `data:image/png;base64,${recurso("flecha.png").toString("base64")}`;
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
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={flecha} width={34} height={34} alt="" />
            <div style={{ marginLeft: 20, fontFamily: "Poppins", fontSize: 25, letterSpacing: 9 }}>RESUELTO</div>
            <div style={{ marginLeft: 24, fontSize: 24, color: "#9E9882" }}>{eyebrow}</div>
          </div>
          <div
            style={{
              marginTop: 36,
              fontFamily: "Montserrat",
              fontSize: t.length > 60 ? 54 : 64,
              letterSpacing: "-0.04em",
              lineHeight: 1.08,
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
            }}
          >
            {cta}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Montserrat", data: recurso("montserrat-800.ttf"), weight: 800 },
        { name: "Inter", data: recurso("inter-500.ttf"), weight: 500 },
        { name: "Poppins", data: recurso("poppins-600.ttf"), weight: 600 },
      ],
    },
  );
}
