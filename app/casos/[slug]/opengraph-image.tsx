import { SITE } from "@/lib/constants";
import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Vista previa al compartir cada caso.
export const alt = "Caso de RESUELTO, agencia de publicidad con IA en Lima";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SITE.proof.cases.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const caso = SITE.proof.cases.find((c) => c.slug === slug);
  return tarjetaOg({
    eyebrow: caso ? `Caso · ${caso.sector}` : "Casos de RESUELTO",
    titulo: caso ? caso.client : "Casos de RESUELTO",
    bajada: caso?.result,
    ruta: `resueltoagency.com/casos/${slug}`,
    cta: "Ver el caso →",
  });
}
