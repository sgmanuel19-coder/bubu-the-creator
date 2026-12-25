import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Lo que se ve al compartir la página por WhatsApp, LinkedIn o Meta.
export const alt = "El equipo de RESUELTO";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Sobre nosotros",
    titulo: "Agencia de publicidad con IA",
    bajada: "Un solo equipo en Lima para tu spot, tu web y tus anuncios.",
    ruta: "resueltoagency.com/sobre-mi",
    cta: "Conocer al equipo",
  });
}
