import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

export const alt = "Guías de RESUELTO sobre precios y publicidad con IA";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "RESUELTO · Guías",
    titulo: "Guías para contratar tu publicidad y tu página web",
    bajada: "Cuánto cuesta, cuánto demora y cuándo no conviene.",
    ruta: "resueltoagency.com/guias",
    cta: "Leer →",
  });
}
