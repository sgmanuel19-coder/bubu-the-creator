import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Portafolio from "@/components/nuevos/Portafolio";
import { SITE } from "@/lib/nuevos/constants";
import type { Metadata } from "next";
import BarraMovil from "@/components/nuevos/BarraMovil";

export const metadata: Metadata = {
  title: `Portafolio de marketing y publicidad con IA | ${SITE.brandName}`,
  description:
    "Spots con IA, videojuegos y eventos para WIN, Hexing y Wellmax, y páginas web para vender. Lee qué solución creamos para cada empresa.",
  alternates: { canonical: "https://www.resueltoagency.com/casos" },
  openGraph: {
    title: `Portafolio de marketing y publicidad con IA | ${SITE.brandName}`,
    description:
      "Spots con IA, videojuegos y eventos para WIN, Hexing y Wellmax, y páginas web para vender. Lee qué solución creamos para cada empresa.",
    url: "https://www.resueltoagency.com/casos",
  },
};

export default function CasosPage() {
  return (
    <main className="relative">
      <Navbar />
      <Portafolio />
      <Footer />
      <BarraMovil />
    </main>
  );
}
