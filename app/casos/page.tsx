import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Portafolio from "@/components/nuevos/Portafolio";
import { SITE } from "@/lib/nuevos/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Casos de WIN, Livoltek y Wellmax | ${SITE.brandName}`,
  description:
    "Videos y contenido con IA para WIN, Livoltek y Wellmax, y campañas anteriores del equipo para Wong y Redondos. Mira las piezas y lee cada caso.",
  alternates: { canonical: "https://www.resueltoagency.com/casos" },
  openGraph: {
    title: `Casos de WIN, Livoltek y Wellmax | ${SITE.brandName}`,
    description:
      "Videos y contenido con IA para WIN, Livoltek y Wellmax, y campañas anteriores del equipo para Wong y Redondos. Mira las piezas y lee cada caso.",
    url: "https://www.resueltoagency.com/casos",
  },
};

export default function CasosPage() {
  return (
    <main className="relative">
      <Navbar />
      <Portafolio />
      <Footer />
    </main>
  );
}
