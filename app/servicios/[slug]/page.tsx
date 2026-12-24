import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicioDetalle from "@/components/ServicioDetalle";
import ServicioDetalleNuevo from "@/components/nuevos/ServicioDetalle";
import { SERVICIOS as SERVICIOS_BASE } from "@/lib/servicios";
import { SERVICIOS as SERVICIOS_NUEVOS } from "@/lib/nuevos/servicios";
import { guiasDe } from "@/lib/guias";
import { DETALLE as DETALLE_BASE, type DetalleServicio } from "@/lib/servicios-detalle";
import { DETALLE as DETALLE_NUEVO, type DetalleServicio as DetalleNuevo } from "@/lib/nuevos/servicios-detalle";

// Los servicios con texto aprobado usan lib/nuevos; los demás siguen igual.
const serviciosDe = (slug: string) => (DETALLE_NUEVO[slug] ? SERVICIOS_NUEVOS : SERVICIOS_BASE);
const detalleDe = (slug: string) => DETALLE_NUEVO[slug] ?? DETALLE_BASE[slug];

// Mono técnica de la capa de metadatos (folio, niveles, órdenes). Se carga
// solo en estas páginas: el resto del sitio no la paga.
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const BASE = "https://www.resueltoagency.com";

// En producción el componente esconde lo de revisión, pero todo lo que recibe
// viaja igual en el payload de Next y se lee en el código fuente. Por eso se
// filtra aquí, en el servidor: notas internas, casos y pasos sin autorización
// y piezas pendientes no salen de producción.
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

export function generateStaticParams() {
  return SERVICIOS_BASE.filter((s) => DETALLE_BASE[s.id]).map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviciosDe(slug).find((x) => x.id === slug);
  const d = detalleDe(slug);
  if (!s || !d) return {};
  const url = `${BASE}/servicios/${s.id}`;
  // El título sale de tituloSeo (doc 12) o, si falta, del H1 (doc 07 §0).
  const titulo = `${d.h1} ${d.h1Acento}`.replace(/\s+/g, " ").trim();
  const title = d.tituloSeo ?? titulo;
  const description = d.descripcionSeo ?? d.bajada;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
  };
}

export default async function ServicioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const SERVICIOS = serviciosDe(slug);
  const i = SERVICIOS.findIndex((x) => x.id === slug);
  const revision = process.env.VERCEL_ENV !== "production";
  const base = detalleDe(slug);
  if (i === -1 || !base) notFound();
  const d = revision ? base : paraPublico(base);

  const s = SERVICIOS[i];
  const siguiente = SERVICIOS[(i + 1) % SERVICIOS.length];
  const url = `${BASE}/servicios/${s.id}`;

  // Datos estructurados: el servicio, sus preguntas frecuentes y la ruta.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: d.bajada,
      url,
      areaServed: { "@type": "City", name: "Lima" },
      provider: { "@type": "Organization", name: "RESUELTO", url: BASE },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faq.map((q) => ({
        "@type": "Question",
        name: q.p,
        acceptedAnswer: { "@type": "Answer", text: q.r },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
        { "@type": "ListItem", position: 2, name: "Servicios", item: `${BASE}/servicios` },
        { "@type": "ListItem", position: 3, name: s.title, item: url },
      ],
    },
  ];

  const props = {
    s,
    total: SERVICIOS.length,
    siguiente,
    revision,
    guias: guiasDe(s.id).map(({ slug, titulo, resumen }) => ({ slug, titulo, resumen })),
  };

  return (
    <main className={`relative ${mono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      {/* `revision`: borradores, casos sin autorización y pendientes solo se
          ven en local y en las previews de Vercel. En producción no salen. */}
      {DETALLE_NUEVO[slug] ? (
        <ServicioDetalleNuevo {...props} d={d as DetalleNuevo} />
      ) : (
        <ServicioDetalle {...props} d={d} />
      )}
      <Footer />
    </main>
  );
}
