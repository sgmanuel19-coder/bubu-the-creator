import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIAS, minutosDe } from "@/lib/guias";
import { jsonLd } from "@/lib/jsonld";

const BASE = "https://www.resueltoagency.com";
const title = "Guías de precios de publicidad con IA y web | RESUELTO";
const description =
  "Cuánto cuesta un spot con IA o una página web, cómo se hace un spot sin rodaje y qué pedir antes de contratar. Con precios y fuentes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${BASE}/guias` },
  openGraph: { title, description, url: `${BASE}/guias`, siteName: "RESUELTO", locale: "es_PE", type: "website" },
};

export default function GuiasPage() {
  const datos = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: GUIAS.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.titulo,
      url: `${BASE}/guias/${g.slug}`,
    })),
  };
  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(datos) }} />
      <Navbar />
      <div className="container-base gu-indice">
        <h1>Guías para contratar tu publicidad y tu página web</h1>
        <p className="gu-bajada">
          Respondemos lo que nos preguntan antes de una cotización: cuánto cuesta, cuánto demora y cuándo no conviene.
          Cada precio dice de dónde sale.
        </p>
        <div className="gu-lista">
          {GUIAS.map((g) => (
            <Link key={g.slug} href={`/guias/${g.slug}`} className="gu-tarjeta">
              <span className="gu-tarjeta-img">
                <Image src={g.video.poster} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />
              </span>
              <h2>{g.titulo}</h2>
              <p>{g.resumen}</p>
              <span className="gu-meta">{minutosDe(g)} min de lectura</span>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
