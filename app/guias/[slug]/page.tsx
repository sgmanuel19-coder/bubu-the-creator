import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoopVideo from "@/components/LoopVideo";
import { GUIAS, guiaPor, minutosDe, fechaLarga, type Bloque } from "@/lib/guias";
import { SERVICIOS } from "@/lib/servicios";
import { cotizarHref, fraseServicio } from "@/lib/cotizacion";
import { SITE } from "@/lib/constants";
import { jsonLd } from "@/lib/jsonld";

const BASE = "https://www.resueltoagency.com";

export const dynamicParams = false;
export function generateStaticParams() {
  return GUIAS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guiaPor((await params).slug);
  if (!g) return {};
  const url = `${BASE}/guias/${g.slug}`;
  return {
    title: { absolute: g.tituloSeo },
    description: g.descripcion,
    alternates: { canonical: url },
    openGraph: {
      title: g.tituloSeo,
      description: g.descripcion,
      url,
      siteName: "RESUELTO",
      locale: "es_PE",
      type: "article",
      publishedTime: g.publicado,
      modifiedTime: g.actualizado,
    },
  };
}

const ancla = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Que «S/ 18,000» o «USD 1,500» no se partan entre dos líneas.
const junto = (t: string) => t.replace(/(S\/|USD) (?=\d)/g, "$1\u00a0");

function Contenido({ b }: { b: Bloque }) {
  if (b.tipo === "p") return <p>{junto(b.texto)}</p>;
  if (b.tipo === "h3") return <h3>{b.texto}</h3>;
  if (b.tipo === "lista") {
    const items = b.items.map((i) => (
      <li key={i.d}>
        {i.t && <strong>{i.t} </strong>}
        {junto(i.d)}
      </li>
    ));
    return b.orden ? <ol>{items}</ol> : <ul>{items}</ul>;
  }
  return (
    <figure className="gu-tabla">
      <table>
        <caption>{b.titulo}</caption>
        <thead>
          <tr>{b.cabeza.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {b.filas.map((f) => (
            <tr key={f.join("|")}>
              {f.map((c, i) => (
                <td key={i} data-col={b.cabeza[i]}>{junto(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {b.nota && <figcaption>{junto(b.nota)}</figcaption>}
    </figure>
  );
}

export default async function GuiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guiaPor((await params).slug);
  if (!g) notFound();
  const s = SERVICIOS.find((x) => x.id === g.servicio)!;
  const url = `${BASE}/guias/${g.slug}`;
  const relacionadas = g.relacionadas.map(guiaPor).filter((x) => x !== undefined);
  const org = { "@type": "Organization", "@id": `${BASE}/#organization`, name: "Resuelto", url: BASE };
  const wa = `${SITE.links.whatsapp}?text=${encodeURIComponent(`Hola, leí su guía y quiero cotizar ${fraseServicio(s.id, s.title)}.`)}`;

  const datos = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.titulo,
      description: g.descripcion,
      image: `${BASE}${g.video.poster}`,
      datePublished: g.publicado,
      dateModified: g.actualizado,
      inLanguage: "es-PE",
      author: org,
      publisher: org,
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faq.map((q) => ({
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
        { "@type": "ListItem", position: 2, name: "Guías", item: `${BASE}/guias` },
        { "@type": "ListItem", position: 3, name: g.titulo, item: url },
      ],
    },
  ];

  return (
    <main className="relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(datos) }} />
      <Navbar />
      <article className="gu">
        <header className="gu-cab">
          <nav aria-label="Ruta" className="gu-ruta">
            <Link href="/guias">Guías</Link>
          </nav>
          <h1>{g.titulo}</h1>
          <p className="gu-meta">
            Por el equipo de <Link href="/sobre-mi">Resuelto</Link>, agencia de publicidad con IA en Lima · Actualizado el{" "}
            <time dateTime={g.actualizado}>{fechaLarga(g.actualizado)}</time> · {minutosDe(g)} min de lectura
          </p>
          <p className="gu-respuesta">{junto(g.respuesta)}</p>
        </header>

        <figure className="gu-video">
          <div>
            <LoopVideo src={g.video.src} poster={g.video.poster} />
          </div>
          <figcaption>
            {g.video.pie} <Link href={g.video.href}>Ver más</Link>
          </figcaption>
        </figure>

        <nav aria-label="Contenido de la guía" className="gu-indice-int">
          <strong>En esta guía</strong>
          <ul>
            {g.secciones.map((x) => (
              <li key={x.h2}><a href={`#${ancla(x.h2)}`}>{x.h2}</a></li>
            ))}
          </ul>
        </nav>

        {g.secciones.map((x) => (
          <section key={x.h2} id={ancla(x.h2)}>
            <h2>{x.h2}</h2>
            {x.bloques.map((b, i) => <Contenido key={i} b={b} />)}
          </section>
        ))}

        <section>
          <h2>Preguntas frecuentes</h2>
          {g.faq.map((q) => (
            <div key={q.p}>
              <h3>{q.p}</h3>
              <p>{junto(q.r)}</p>
            </div>
          ))}
        </section>

        <aside className="gu-cta">
          <h2>¿Quieres el precio de tu proyecto?</h2>
          <p>
            Cuéntanos qué necesitas y te respondemos en el día. Si prefieres ver primero qué incluye, entra a{" "}
            <Link href={`/servicios/${s.id}`}>{s.title}</Link>.
          </p>
          <div>
            <Link href={cotizarHref(s.id)} className="btn-glow">Cotizar</Link>
            <a href={wa} className="btn-outline" data-wa="cotizar" data-loc="cierre" data-service={s.id} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </div>
        </aside>

        {relacionadas.length > 0 && (
          <section className="gu-mas">
            <h2>También te puede servir</h2>
            <ul>
              {relacionadas.map((r) => (
                <li key={r.slug}><Link href={`/guias/${r.slug}`}>{r.titulo}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <footer className="gu-fuentes">
          <h2>Fuentes</h2>
          <ul>
            {g.fuentes.map((f) => (
              <li key={f.url}>
                <a href={f.url} target="_blank" rel="nofollow noopener noreferrer">{f.nombre}</a> ({f.fecha})
              </li>
            ))}
          </ul>
          <p>Los precios de Resuelto son los publicados en esta web y no incluyen IGV.</p>
        </footer>
      </article>
      <Footer />
    </main>
  );
}
