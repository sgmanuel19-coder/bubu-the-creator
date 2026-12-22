import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicioDetalle from "@/components/ServicioDetalle";
import { SERVICIOS } from "@/lib/servicios";
import type { DetalleServicio } from "@/lib/servicios-detalle";
import { SLUGS_EXTERIOR, detalleExterior, PAISES_EXTERIOR } from "@/lib/servicios-exterior";

// Páginas de destino de la pauta fuera del Perú (doc 67). Misma oferta que
// /servicios/[slug], sin «Lima» y sin botón para llamar. noindex: no están
// en el sitemap ni deben competir con /servicios en Google.

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const BASE = "https://www.resueltoagency.com";

// Igual que en /servicios/[slug]: lo interno no sale de producción.
function paraPublico(d: DetalleServicio): DetalleServicio {
  const destacado =
    d.destacado?.tipo === "pasos" && d.destacado.requiereAutorizacion ? undefined : d.destacado;
  return {
    ...d,
    pendientes: [],
    casos: d.casos.filter((c) => !c.requiereAutorizacion),
    portafolio: d.portafolio.filter((p) => p.tipo !== "pendiente"),
    destacado,
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS_EXTERIOR.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = detalleExterior(slug);
  if (!d) return {};
  const title = d.tituloSeo ?? `${d.h1} ${d.h1Acento}`.replace(/\s+/g, " ").trim();
  const description = d.descripcionSeo ?? d.bajada;
  const url = `${BASE}/lp/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: { title, description, url },
  };
}

export default async function LandingExterior({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = SERVICIOS.findIndex((x) => x.id === slug);
  const base = detalleExterior(slug);
  if (i === -1 || !base) notFound();
  const revision = process.env.VERCEL_ENV !== "production";
  const d = revision ? base : paraPublico(base);
  const s = SERVICIOS[i];
  const siguiente = SERVICIOS[(i + 1) % SERVICIOS.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: d.bajada,
    url: `${BASE}/lp/${slug}`,
    areaServed: PAISES_EXTERIOR.map((name) => ({ "@type": "Country", name })),
    provider: { "@type": "Organization", name: "Resuelto", url: BASE },
  };

  return (
    <main className={`relative ${mono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <ServicioDetalle s={s} d={d} total={SERVICIOS.length} siguiente={siguiente} revision={revision} exterior />
      <Footer />
    </main>
  );
}
