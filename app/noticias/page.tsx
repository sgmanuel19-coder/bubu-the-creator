import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIAS, minutosDe } from "@/lib/guias";
import { jsonLd } from "@/lib/jsonld";
import { SITE } from "@/lib/constants";
import BarraMovil from "@/components/nuevos/BarraMovil";

// Lo más nuevo primero. En la misma fecha se respeta el orden de la lista:
// la serie de videos como está escrita y las guías anteriores de la última a la primera.
const NOTICIAS = [...GUIAS.filter((g) => g.soloNoticias), ...GUIAS.filter((g) => !g.soloNoticias).reverse()].sort((a, b) =>
  b.publicado.localeCompare(a.publicado),
);
const BASE = "https://www.resueltoagency.com";
const title = "Noticias de marketing y publicidad con IA | RESUELTO";
const description =
  "SEO y respuestas de la IA, publicidad y video con IA, ferias y precios. Artículos con fuentes para decidir el marketing de tu empresa.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${BASE}/noticias` },
  openGraph: { title, description, url: `${BASE}/noticias`, siteName: "RESUELTO", locale: "es_PE", type: "website" },
};

export default function NoticiasPage() {
  const datos = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: NOTICIAS.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.titulo,
      url: `${BASE}/noticias/${g.slug}`,
    })),
  };
  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(datos) }} />
      <Navbar />
      <div className="container-base gu-indice">
        <h1>Noticias de marketing y publicidad con IA</h1>
        <p className="gu-bajada">
          Para dueños y jefes de marketing, aquí explicamos el marketing y la publicidad con IA. Vemos cómo aparecer en Google y en las
          respuestas de la IA, qué video le conviene a tu producto, cómo atraer visitas a tu stand y cuánto cuestan un spot y una página web.
          Todo lo escribe el mismo equipo que hace la estrategia, produce las piezas y mide las campañas, con las fuentes al final.
        </p>
        <div className="gu-lista">
          {NOTICIAS.map((g) => (
            <Link key={g.slug} href={`/noticias/${g.slug}`} className="gu-tarjeta">
              <span className="gu-tarjeta-img">
                <Image src={g.video.poster} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />
              </span>
              <span className="gu-tema">{g.tema ? g.tema : g.slug.startsWith("cuanto-cuesta") ? "Mercado y precios" : "Proceso y herramientas"}</span>
              <h2>{g.titulo}</h2>
              <p>{g.resumen}</p>
              <span className="gu-meta">{minutosDe(g)} min de lectura</span>
            </Link>
          ))}
        </div>
        <aside className="gu-cta">
          <h2>Lleva el marketing y la publicidad con IA a tu empresa</h2>
          <p>Cuéntanos qué vendes y a quién, y preparamos tu propuesta. Te respondemos en 1 día hábil.</p>
          <div>
            <Link href="/cotizar" className="btn-glow">Cotizar</Link>
            <a href={SITE.links.whatsapp} className="btn-outline" data-loc="cierre" target="_blank" rel="noopener noreferrer">
              Hablar por WhatsApp
            </a>
          </div>
        </aside>
        <aside className="gu-academy">
          <h2>¿Quieres aprender publicidad con IA por tu cuenta?</h2>
          <p>
            RESUELTO Academy es nuestra comunidad en línea sobre creatividad publicitaria con IA. Si quieres que
            aprenda tu equipo, mira la <Link href="/servicios/capacitacion-ia">capacitación para empresas</Link>.
          </p>
          <a href="https://www.skool.com/the-ai-creative-process-3410/about" target="_blank" rel="noopener noreferrer">Conocer la Academy →</a>
        </aside>
      </div>
      <Footer />
      <BarraMovil />
    </main>
  );
}
