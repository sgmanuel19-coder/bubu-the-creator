import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import { SERVICIOS } from "@/lib/servicios";
import { jsonLd } from "@/lib/jsonld";

// ─── Static params ────────────────────────────────────────────────────────────
export function generateStaticParams() {
  return SITE.proof.cases.map((c) => ({ slug: c.slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────
// Título y descripción para Google: la búsqueda y la cifra real del caso
// (datos de SITE.proof.cases). Si falta un caso, se arma con cliente y sector.
const SEO_CASO: Record<string, { title: string; description: string }> = {
  wellmax: {
    title: "Caso Wellmax: video de producto y UGC con IA | RESUELTO",
    description: "Wellmax, marca de iluminación LED, produce video de producto, UGC y storytelling con IA, sin rodajes. Así funciona su sistema de contenido.",
  },
  "resuelto-ia": {
    title: "Caso propio: automatización y contenido con IA | RESUELTO",
    description: "Nuestro laboratorio: automatizaciones en N8N, bot de WhatsApp con IA y piezas audiovisuales generadas con IA, en operación continua.",
  },
  "win-internet": {
    title: "Caso WIN Internet: +2.5M vistas en TikTok | RESUELTO",
    description: "Más de 3 años con WIN Internet: +2.5M vistas orgánicas al año en TikTok y +99 piezas publicadas. Cómo se volvió autoridad digital en telecom.",
  },
  "wong-cencosud": {
    title: "Caso Wong Cencosud: +300 piezas de contenido | RESUELTO",
    description: "Año y medio de producción ágil para Wong (Cencosud): lanzamientos premium, campañas de temporada y +300 piezas de contenido con pauta.",
  },
  redondos: {
    title: "Caso Redondos: campaña navideña con +2.5M vistas | RESUELTO",
    description: "Campaña navideña de Redondos con Stefano Peschiera: +150K vistas y +5,000 comentarios en 24 horas, y +2.5M de vistas en toda la campaña.",
  },
  livoltek: {
    title: "Caso Livoltek: video B2B con IA para energía | RESUELTO",
    description: "Video caso de Livoltek en ExpoSolar 2025, cobertura del evento y fake podcast, con IA para explicar tecnología solar en ferias y ventas B2B.",
  },
  "manana-me-caso": {
    title: "Caso Mañana Me Caso: redes para una película | RESUELTO",
    description: "Cobertura del rodaje de Mañana Me Caso: detrás de cámaras con elenco e influencers y cientos de miles de vistas orgánicas en redes.",
  },
};

// Remate del H1: qué se hizo, con las palabras con las que se busca. El nombre
// del cliente solo («Wellmax») no le dice nada a Google ni a quien no lo conoce.
const H1_CASO: Record<string, string> = {
  wellmax: "video de producto y UGC con IA",
  "resuelto-ia": "automatización y contenido con IA",
  "win-internet": "contenido para TikTok con +2.5M vistas al año",
  "wong-cencosud": "+300 piezas de contenido para retail",
  redondos: "campaña navideña con +2.5M vistas",
  livoltek: "video B2B con IA para energía solar",
  "manana-me-caso": "redes sociales para una película",
};

// Video del caso ya publicado en la portada (CasosReel).
const VIDEO_CASO: Record<string, string> = {
  wellmax: "/videos/casos/wellmax",
  "win-internet": "/videos/casos/win-huawei",
  livoltek: "/videos/casos/livoltek-hexing",
};

// Servicios que intervinieron, para enlazar cada caso con su página.
const SERVICIOS_CASO: Record<string, string[]> = {
  wellmax: ["spot-publicitario-ia"],
  "resuelto-ia": ["spot-publicitario-ia", "capacitacion-ia"],
  "win-internet": ["spot-publicitario-ia"],
  "wong-cencosud": ["spot-publicitario-ia"],
  redondos: ["spot-publicitario-ia"],
  livoltek: ["spot-publicitario-ia", "eventos-corporativos"],
  "manana-me-caso": ["spot-publicitario-ia", "eventos-corporativos"],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const caso = SITE.proof.cases.find((c) => c.slug === slug);
  if (!caso) return {};
  const seo = SEO_CASO[caso.slug];
  const title = seo?.title ?? `Caso ${caso.client}: ${caso.sector} | ${SITE.brandName}`;
  const description = seo?.description ?? caso.result;
  const url = `https://www.resueltoagency.com/casos/${caso.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.brandName,
      locale: "es_PE",
      type: "website",
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function CasoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caso = SITE.proof.cases.find((c) => c.slug === slug);
  if (!caso) notFound();

  const extra = caso as unknown as { status?: string; iaCategories?: string[] };
  const IA_LABEL: Record<string, string> = {
    "video-producto": "Video Producto IA",
    "ugc": "UGC IA",
    "storytelling": "Storytelling IA",
    "estrategia": "Estrategia IA",
    "generativo": "Generativo / Visual IA",
    "automatizacion": "Automatización IA",
  };

  const index = SITE.proof.cases.indexOf(caso);
  const isGreen = index % 2 === 0;
  const accentRgb = isGreen ? "26,128,255" : "77,159,255";
  const accentHex = isGreen ? "#1A80FF" : "#4D9FFF";

  const video = VIDEO_CASO[caso.slug];
  const servicios = (SERVICIOS_CASO[caso.slug] ?? [])
    .map((id) => SERVICIOS.find((s) => s.id === id))
    .filter((s) => s !== undefined);
  const BASE = "https://www.resueltoagency.com";
  const datos = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: SEO_CASO[caso.slug]?.title.replace(" | RESUELTO", "") ?? caso.client,
      description: SEO_CASO[caso.slug]?.description ?? caso.result,
      url: `${BASE}/casos/${caso.slug}`,
      image: encodeURI(`${BASE}${video ? `${video}.jpg` : caso.image}`),
      inLanguage: "es-PE",
      creator: { "@type": "Organization", "@id": `${BASE}/#organization`, name: "Resuelto" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: BASE },
        { "@type": "ListItem", position: 2, name: "Portafolio", item: `${BASE}/casos` },
        { "@type": "ListItem", position: 3, name: caso.client, item: `${BASE}/casos/${caso.slug}` },
      ],
    },
  ];

  return (
    <main className="relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(datos) }} />
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-20"
          style={{ background: `radial-gradient(ellipse, rgba(${accentRgb},1) 0%, transparent 70%)` }}
        />
        <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />

        <div className="container-base relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <Link
              href="/casos"
              className="inline-flex items-center font-display text-[0.68rem] tracking-widest uppercase text-muted hover:text-cream transition-colors"
            >
              ← Portafolio
            </Link>
            <span className="text-muted/30">/</span>
            <span className="font-display text-[0.68rem] tracking-widest uppercase" style={{ color: accentHex }}>
              {caso.client}
            </span>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
            {/* Left: text */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {extra.status === "activo" && (
                  <span className="inline-flex items-center gap-1.5 font-display font-bold text-[0.65rem] tracking-widest uppercase px-3 py-1.5 rounded"
                    style={{ color: "#1A80FF", background: "rgba(26,128,255,0.1)", border: "1px solid rgba(26,128,255,0.4)" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" /> Cliente activo
                  </span>
                )}
                <span
                  className="inline-block font-display font-bold text-[0.65rem] tracking-widest uppercase px-3 py-1.5 rounded"
                  style={{
                    color: accentHex,
                    background: `rgba(${accentRgb},0.08)`,
                    border: `1px solid rgba(${accentRgb},0.2)`,
                  }}
                >
                  {caso.sector}
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tighter leading-[1.05] text-cream mb-6"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
              >
                {caso.client}
                {H1_CASO[caso.slug] && <span className="sr-only">: </span>}
                {H1_CASO[caso.slug] && (
                  <span className="mt-4 block text-[0.45em] font-bold leading-[1.2] tracking-tight" style={{ color: accentHex }}>
                    {H1_CASO[caso.slug]}
                  </span>
                )}
              </h1>

              <p className="font-body text-muted text-base lg:text-lg leading-relaxed max-w-xl mb-5">
                {caso.problem}
              </p>

              {extra.iaCategories && extra.iaCategories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {extra.iaCategories.map((c) => (
                    <span key={c}
                      className="text-[11px] font-display font-semibold px-3 py-1.5 rounded-lg"
                      style={{ background: "rgba(26,128,255,0.08)", border: "1px solid rgba(26,128,255,0.22)", color: "rgba(120,180,255,0.95)" }}>
                      {IA_LABEL[c] ?? c}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right: portfolio image */}
            <div
              className="relative rounded-2xl overflow-hidden border"
              style={{
                aspectRatio: video ? "4/3" : "16/9",
                borderColor: `rgba(${accentRgb},0.2)`,
                background: `rgba(${accentRgb},0.03)`,
              }}
            >
              {video ? (
                <video
                  src={`${video}.mp4`}
                  poster={`${video}.jpg`}
                  controls
                  playsInline
                  preload="none"
                  className="absolute inset-0 h-full w-full object-cover"
                  aria-label={`Video del caso ${caso.client}`}
                />
              ) : (
                <Image
                  src={caso.image}
                  alt={`Piezas producidas para ${caso.client}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              )}
              {/* Accent line top */}
              <div
                className="absolute top-0 left-0 right-0 h-px z-10"
                style={{ background: `linear-gradient(90deg, rgba(${accentRgb},0.9) 0%, transparent 70%)` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="h-px mx-6 lg:mx-8" style={{ background: `rgba(${accentRgb},0.12)` }} />

      {/* ── Body: Problema / Solución / Resultado ── */}
      <section className="relative section-padding">
        <div className="container-base">
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">

            {/* Problema */}
            <div
              className="rounded-2xl p-7 border"
              style={{
                background: `rgba(${accentRgb},0.03)`,
                borderColor: `rgba(${accentRgb},0.12)`,
              }}
            >
              <span className="font-display font-bold text-[0.62rem] tracking-widest uppercase mb-3 block" style={{ color: accentHex }}>
                01 · El problema
              </span>
              <p className="font-body text-muted text-sm leading-relaxed">
                {caso.problem}
              </p>
            </div>

            {/* Solución */}
            <div
              className="rounded-2xl p-7 border"
              style={{
                background: `rgba(${accentRgb},0.05)`,
                borderColor: `rgba(${accentRgb},0.18)`,
              }}
            >
              <span className="font-display font-bold text-[0.62rem] tracking-widest uppercase mb-3 block" style={{ color: accentHex }}>
                02 · La solución
              </span>
              <p className="font-body text-muted text-sm leading-relaxed">
                {caso.solution}
              </p>
            </div>

            {/* Resultado */}
            <div
              className="rounded-2xl p-7 border"
              style={{
                background: `rgba(${accentRgb},0.07)`,
                borderColor: `rgba(${accentRgb},0.3)`,
              }}
            >
              <span className="font-display font-bold text-[0.62rem] tracking-widest uppercase mb-3 block" style={{ color: accentHex }}>
                03 · El resultado
              </span>
              <p className="font-body text-cream text-sm leading-relaxed font-medium">
                {caso.result}
              </p>
            </div>
          </div>

          {/* IA role (if present) */}
          {caso.iaRole && (
            <div
              className="mt-6 rounded-2xl p-6 border flex items-start gap-4"
              style={{
                background: `rgba(${accentRgb},0.04)`,
                borderColor: `rgba(${accentRgb},0.15)`,
              }}
            >
              <span className="text-xl flex-shrink-0">🤖</span>
              <div>
                <span
                  className="font-display font-bold text-[0.62rem] tracking-widest uppercase block mb-1.5"
                  style={{ color: accentHex }}
                >
                  IA en este caso
                </span>
                <p className="font-body text-muted text-sm leading-relaxed">
                  {caso.iaRole}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Servicios del caso ── */}
      {servicios.length > 0 && (
        <section className="pb-14">
          <div className="container-base">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-cream mb-5">Servicios de este caso</h2>
            <ul className="space-y-3">
              {servicios.map((s) => (
                <li key={s.id} className="font-body text-muted leading-relaxed">
                  <Link href={`/servicios/${s.id}`} className="font-semibold text-cream underline decoration-[#1A80FF] underline-offset-4">
                    {s.title}
                  </Link>
                  : {s.tagline}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Back nav ── */}
      <section className="pb-10">
        <div className="container-base flex items-center justify-between flex-wrap gap-4">
          <Link
            href="/casos"
            className="font-display font-semibold text-sm tracking-wide text-muted hover:text-cream transition-colors border-b border-white/15 pb-1"
          >
            ← Ver todos los casos
          </Link>

          {/* Next / Prev */}
          <div className="flex gap-4">
            {index > 0 && (
              <Link
                href={`/casos/${SITE.proof.cases[index - 1].slug}`}
                className="font-display font-semibold text-sm tracking-wide border-b pb-1 transition-colors"
                style={{ color: accentHex, borderColor: `rgba(${accentRgb},0.35)` }}
              >
                ← {SITE.proof.cases[index - 1].client}
              </Link>
            )}
            {index < SITE.proof.cases.length - 1 && (
              <Link
                href={`/casos/${SITE.proof.cases[index + 1].slug}`}
                className="font-display font-semibold text-sm tracking-wide border-b pb-1 transition-colors"
                style={{ color: accentHex, borderColor: `rgba(${accentRgb},0.35)` }}
              >
                {SITE.proof.cases[index + 1].client} →
              </Link>
            )}
          </div>
        </div>
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
