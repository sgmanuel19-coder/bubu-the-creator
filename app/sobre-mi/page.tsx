import Navbar from "@/components/Navbar";
import Nosotros from "@/components/Nosotros";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";
import BarraMovil from "@/components/nuevos/BarraMovil";

export const metadata: Metadata = {
  title: `Sobre nosotros, el equipo de ${SITE.brandName}`,
  description:
    "El equipo de Resuelto, agencia de marketing y publicidad con IA. Estrategia, dirección creativa, diseño, páginas web, campañas y eventos.",
  alternates: { canonical: "https://www.resueltoagency.com/sobre-mi" },
  openGraph: {
    title: `Sobre nosotros, el equipo de ${SITE.brandName}`,
    description:
      "El equipo de Resuelto, agencia de marketing y publicidad con IA. Estrategia, dirección creativa, diseño, páginas web, campañas y eventos.",
    url: "https://www.resueltoagency.com/sobre-mi",
  },
};

export default function SobreNosotrosPage() {
  return (
    <main className="relative">
      <Navbar />
      <Nosotros />
      <Footer />
      <BarraMovil />
    </main>
  );
}
