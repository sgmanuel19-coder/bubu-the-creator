import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Lo que se ve al compartir la página por WhatsApp, LinkedIn o Meta.
export const alt = "Servicios de RESUELTO, agencia de marketing y publicidad con IA";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Servicios",
    titulo: "Servicios de marketing y publicidad con IA",
    bajada: "Google Ads, SEO, páginas web, tiendas virtuales, spots, eventos, videojuegos y capacitación.",
    ruta: "resueltoagency.com/servicios",
    cta: "Ver los servicios",
  });
}
