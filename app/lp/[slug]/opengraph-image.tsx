import { SLUGS_EXTERIOR, detalleExterior } from "@/lib/servicios-exterior";
import { detalleExterior as detalleNuevo } from "@/lib/nuevos/servicios-exterior";
import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Vista previa al compartir las páginas de la pauta fuera del Perú.
export const alt = "RESUELTO, agencia de publicidad con IA";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SLUGS_EXTERIOR.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = detalleNuevo(slug) ?? detalleExterior(slug);
  return tarjetaOg({
    eyebrow: "RESUELTO · Agencia con IA",
    titulo: d ? `${d.h1} ${d.h1Acento}` : "RESUELTO",
    bajada: d?.descripcionSeo ?? d?.bajada,
    ruta: "resueltoagency.com",
    cta: "Cotizar →",
  });
}
