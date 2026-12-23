import { GUIAS, guiaPor } from "@/lib/guias";
import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

export const alt = "Guía de RESUELTO, agencia de publicidad con IA en Lima";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = guiaPor((await params).slug);
  return tarjetaOg({
    eyebrow: "RESUELTO · Guía",
    titulo: g?.titulo ?? "Guías de RESUELTO",
    bajada: g?.resumen,
    ruta: "resueltoagency.com/guias",
    cta: "Leer →",
  });
}
