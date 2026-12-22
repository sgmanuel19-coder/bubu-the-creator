import Navbar from "@/components/Navbar";
import Servicios from "@/components/Servicios";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Servicios de marketing y publicidad con IA en Lima | ${SITE.brandName}`,
  description:
    "Google Ads, SEO, diseño de páginas web, tiendas virtuales, spots publicitarios con IA, eventos corporativos, videojuegos a medida y capacitación en IA para empresas en Lima.",
  alternates: { canonical: "https://www.resueltoagency.com/servicios" },
  openGraph: {
    title: `Servicios | ${SITE.brandName}`,
    description:
      "Ocho servicios en tres áreas: marketing digital, publicidad con IA y eventos, y capacitación en IA.",
    url: "https://www.resueltoagency.com/servicios",
  },
};

export default function ServiciosPage() {
  return (
    <main className="relative">
      <Navbar />
      <Servicios />
      <Footer />
    </main>
  );
}
