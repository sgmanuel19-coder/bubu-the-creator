import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicioDetalle from "@/components/ServicioDetalle";
import ServicioDetalleNuevo from "@/components/nuevos/ServicioDetalle";
import { SERVICIOS as SERVICIOS_BASE } from "@/lib/servicios";
import { SERVICIOS as SERVICIOS_NUEVOS } from "@/lib/nuevos/servicios";
import type { DetalleServicio as DetalleNuevo } from "@/lib/nuevos/servicios-detalle";
import { detalleExterior as detalleNuevo, servicioExterior } from "@/lib/nuevos/servicios-exterior";
import type { DetalleServicio } from "@/lib/servicios-detalle";
import { SLUGS_EXTERIOR, detalleExterior as detalleBase, PAISES_EXTERIOR } from "@/lib/servicios-exterior";

// La página de Spot ya usa el texto aprobado (lib/nuevos); las demás siguen igual.
const detalleExterior = (slug: string) => detalleNuevo(slug) ?? detalleBase(slug);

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
function paraPublico<T extends DetalleServicio>(d: T): T {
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
  const nuevo = Boolean(detalleNuevo(slug));
  const SERVICIOS = nuevo ? SERVICIOS_NUEVOS : SERVICIOS_BASE;
  const i = SERVICIOS.findIndex((x) => x.id === slug);
  const base = detalleExterior(slug);
  if (i === -1 || !base) notFound();
  const revision = process.env.VERCEL_ENV !== "production";
  const d = revision ? base : paraPublico(base);
  const s = nuevo ? servicioExterior(SERVICIOS[i]) : SERVICIOS[i];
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
      {nuevo ? (
        <ServicioDetalleNuevo s={s} d={d as DetalleNuevo} total={SERVICIOS.length} siguiente={siguiente} revision={revision} exterior />
      ) : (
        <ServicioDetalle s={s} d={d} total={SERVICIOS.length} siguiente={siguiente} revision={revision} exterior />
      )}
      <Footer />
    </main>
  );
}
