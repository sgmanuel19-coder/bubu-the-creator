import { SERVICIOS } from "@/lib/servicios";
import { DETALLE } from "@/lib/servicios-detalle";
import { DETALLE as DETALLE_NUEVO } from "@/lib/nuevos/servicios-detalle";
import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Vista previa al compartir cada servicio. Sin este archivo la página
// redefine openGraph y se queda sin imagen.
export const alt = "Servicio de RESUELTO, agencia de publicidad con IA en Lima";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SERVICIOS.filter((s) => DETALLE[s.id]).map((s) => ({ slug: s.id }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = DETALLE_NUEVO[slug] ?? DETALLE[slug];
  const titulo = d ? `${d.h1} ${d.h1Acento}` : "Servicios de RESUELTO";
  return tarjetaOg({
    eyebrow: "RESUELTO · Servicio",
    titulo,
    bajada: d?.bajada,
    ruta: `resueltoagency.com/servicios/${slug}`,
    cta: "Cotizar →",
  });
}
