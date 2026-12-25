import Navbar from "@/components/Navbar";
import Servicios from "@/components/Servicios";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";
import BarraMovil from "@/components/nuevos/BarraMovil";

export const metadata: Metadata = {
  title: { absolute: "Servicios de marketing y publicidad con IA | RESUELTO" },
  description:
    "Google Ads, Meta Ads y TikTok Ads, SEO, páginas web, tiendas virtuales, spots con IA, cobertura de eventos, videojuegos a medida y capacitación en IA para empresas.",
  alternates: { canonical: "https://www.resueltoagency.com/servicios" },
  openGraph: {
    title: `Servicios | ${SITE.brandName}`,
    description:
      "Ocho servicios en tres áreas, con un solo equipo. Marketing digital, publicidad con IA y eventos, y capacitación en IA.",
    url: "https://www.resueltoagency.com/servicios",
  },
};

export default function ServiciosPage() {
  return (
    <main className="relative">
      <Navbar />
      <Servicios />
      <Footer />
      <BarraMovil />
    </main>
  );
}
