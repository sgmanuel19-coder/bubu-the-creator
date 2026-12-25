import Navbar from "@/components/Navbar";
import LandingEnergia from "@/components/LandingEnergia";
import LegalNotice from "@/components/LegalNotice";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Casos de éxito para empresas de energía solar | RESUELTO",
  description:
    "Contamos tus proyectos solares en video, con cobertura de feria e imágenes hechas con IA. Para distribuidores e instaladores de Perú, Colombia y Chile.",
  // Antes era /energia, solo por correo. Roberth pidió el 25-dic-2026 que entre a la
  // web y sirva para pauta. /energia redirige aquí y los enlaces enviados siguen vivos.
  alternates: { canonical: "https://www.resueltoagency.com/casos-de-exito-energia-solar" },
  openGraph: {
    title: "Convertimos proyectos de energía solar en casos de éxito que venden por ti",
    description:
      "Videos de tus proyectos solares, cobertura de feria e imágenes hechas con IA.",
    url: "https://www.resueltoagency.com/casos-de-exito-energia-solar",
  },
};

export default function EnergiaPage() {
  return (
    <main className="relative">
      {/* minimal: la landing llega por cold email y tiene un solo destino —
          no debe ofrecer puertas de salida hacia el resto del sitio. */}
      <Navbar minimal />
      <LandingEnergia />

      <footer className="lp-footer">
        <div className="container-base">
          <div className="lp-footer-top">
            <span className="lp-footer-brand">{SITE.brandName}</span>
            <span className="lp-footer-legal">
              Lima, Perú · {SITE.email} · © {new Date().getFullYear()} RESUELTO SMART SOLUTIONS S.A.C.
            </span>
          </div>
          <div className="lp-footer-docs">
            <LegalNotice />
          </div>
        </div>
      </footer>
    </main>
  );
}
