import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

export const alt = "Noticias de RESUELTO sobre marketing y publicidad con IA";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Noticias",
    titulo: "Noticias de marketing y publicidad con IA",
    bajada: "Procesos, herramientas, páginas web y precios del mercado.",
    ruta: "resueltoagency.com/noticias",
    cta: "Leer",
  });
}
