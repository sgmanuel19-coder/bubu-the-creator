import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Lo que se ve al compartir la página por WhatsApp, LinkedIn o Meta.
export const alt = "Casos de RESUELTO";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Casos",
    titulo: "Casos de spots con IA y campañas",
    bajada: "WIN, Livoltek, Wellmax y ANDET Solar. Wong y Redondos, trayectoria del equipo.",
    ruta: "resueltoagency.com/casos",
    cta: "Ver los casos",
  });
}
