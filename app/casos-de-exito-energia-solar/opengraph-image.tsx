import { OG_SIZE, tarjetaOg } from "@/lib/og-tarjeta";

// Lo que se ve al compartir la página por WhatsApp, LinkedIn o Meta.
export const alt = "RESUELTO para empresas de energía";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return tarjetaOg({
    eyebrow: "Para empresas de energía solar",
    titulo: "Convertimos proyectos de energía solar en casos de éxito que venden por ti",
    bajada: "Videocasos y piezas comerciales con IA para distribuidores, EPC e integradores.",
    ruta: "resueltoagency.com/casos-de-exito-energia-solar",
    cta: "Ver más",
  });
}
