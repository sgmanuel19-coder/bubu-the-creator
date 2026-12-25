import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Lo que se ve al compartir la página por WhatsApp, LinkedIn o Meta.
export const alt = "RESUELTO, agencia de marketing y publicidad con IA";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Estrategia, producción y resultados medidos",
    titulo: "Agencia de marketing y publicidad con IA para que te encuentren y te elijan",
    bajada: "Spots, eventos y ferias, páginas web, tiendas virtuales, Google Ads y SEO.",
    ruta: "resueltoagency.com",
    cta: "Ver el trabajo",
  });
}
