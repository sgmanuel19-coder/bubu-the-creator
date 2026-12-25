"use client";

import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";
import { SOCIOS_VISIBLES, MANIFIESTO, type Socio } from "@/lib/nosotros";

const EASE = [0.16, 1, 0.3, 1] as const;

function waLink(msg: string): string {
  return `${SITE.links.whatsapp}?text=${encodeURIComponent(msg)}`;
}

/* Revelado de línea con máscara (observer en el contenedor visible) */
function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      style={{ display: "block" }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.span
        style={{ display: "block" }}
        variants={{ hidden: { y: 18 }, visible: { y: 0 } }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* Línea del título principal. La animación vive en CSS (.lg-linea) y no en JavaScript:
   así el título se ve desde la primera pintura, aunque el resto todavía cargue. */
function LineaTitulo({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="lg-linea" style={{ ["--lg-d" as string]: `${delay}s` }}>
      <span>{children}</span>
    </span>
  );
}

/* ── Ficha de socio — expediente editorial ────────────────── */
function SocioFicha({ s, index }: { s: Socio; index: number }) {
  return (
    <motion.article
      className="ns-ficha"
      style={{ ["--ns-a" as string]: s.accentRgb }}
      initial={{ y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      {/* índice */}
      <span className="ns-ficha-n">{s.n}<i>/0{SOCIOS_VISIBLES.length}</i></span>

      {/* retrato — recuadro técnico */}
      <div className="ns-ficha-foto">
        {s.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s.photo} alt={s.nombre} loading="lazy" />
        ) : (
          <div className="ns-ficha-ph" aria-label={`Foto de ${s.nombre} pendiente`}>
            <span className="x" aria-hidden="true" />
            <span className="ini">{s.iniciales}</span>
          </div>
        )}
        <span className="ns-ficha-corner tl" aria-hidden="true" />
        <span className="ns-ficha-corner br" aria-hidden="true" />
      </div>

      {/* datos */}
      <div className="ns-ficha-datos">
        <h3>{s.nombre}</h3>
        <span className="ns-ficha-linea" aria-hidden="true" />
        <p className="ns-ficha-roles">
          {s.roles.map((r, i) => (
            <span key={r}>
              {r}
              {i < s.roles.length - 1 && <i aria-hidden="true"> / </i>}
            </span>
          ))}
        </p>
        <p className="ns-ficha-bio">{s.bio}</p>
        {s.equipo && (
          <div className="ns-ficha-marcas">
            <span className="lbl">También en {s.equipo.empresa}</span>
            {s.equipo.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="ns-ficha-logo" src={s.equipo.logo} alt={`Logo de ${s.equipo.empresa}`} width={621} height={85} loading="lazy" />
            )}
            <p>{s.equipo.texto}</p>
          </div>
        )}
        <div className="ns-ficha-marcas">
          <span className="lbl">Marcas con las que ha trabajado, en Resuelto y antes</span>
          <p>{s.marcas}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function Nosotros() {
  return (
    <div className="ns">
      {/* ── HERO — minimal, tipografía protagonista ── */}
      <header className="ns-hero">
        <span className="ns-hero-cross ns-cross-1" aria-hidden="true">+</span>
        <span className="ns-hero-cross ns-cross-2" aria-hidden="true">+</span>
        <div className="container-base" style={{ position: "relative", zIndex: 2 }}>
          <div
            className="ns-meta-row lg-entra"
            style={{ ["--lg-d" as string]: "0.05s" }}
          >
            <span>Resuelto Agency</span>
            <span className="dash" aria-hidden="true" />
            <span>Sobre nosotros</span>
            <span className="dash" aria-hidden="true" />
            <span>Equipo</span>
          </div>

          <h1 className="ns-h1">
            <LineaTitulo delay={0.05}>Agencia de marketing y publicidad con IA</LineaTitulo>{" "}
            <LineaTitulo delay={0.14}><em>que une estrategia, creatividad y datos</em></LineaTitulo>
          </h1>

          <p
            className="ns-sub lg-entra"
            style={{ ["--lg-d" as string]: "0.33s" }}
          >
            Somos una agencia de marketing y publicidad con IA. Ayudamos a empresas de energía, tecnología y consumo
            a explicar lo que venden y llegar a más clientes, con spots, páginas web, campañas, coberturas de eventos
            y videojuegos. Un mismo equipo hace la estrategia, produce las piezas y te explica los resultados.
          </p>
        </div>
      </header>

      {/* ── MANIFIESTO ── */}
      <section className="container-base ns-section">
        <div className="ns-manifiesto">
          <div className="ns-manifiesto-side">
            <span className="ns-label">Con quién trabajamos</span>
          </div>
          <div className="ns-manifiesto-text">
            {MANIFIESTO.map((p, i) => (
              <motion.p
                key={i}
                className={i === 0 ? "lead" : ""}
                initial={{ y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOS SOCIOS — expediente ── */}
      <section className="container-base ns-section ns-equipo" id="equipo">
        <div className="ns-equipo-head">
          <span className="ns-label">Los socios fundadores</span>
          <h2>
            <LineReveal>Un creativo, un director de arte</LineReveal>{" "}
            <LineReveal delay={0.1}>y un estratega dirigen tu marketing y publicidad con IA</LineReveal>
          </h2>
        </div>

        <div className="ns-fichas">
          {SOCIOS_VISIBLES.map((s, i) => <SocioFicha key={s.id} s={s} index={i} />)}
        </div>
      </section>

      {/* ── CTA — minimal ── */}
      <section className="container-base ns-cta">
        <span className="ns-label">Siguiente paso</span>
        <h2>
          <LineReveal>Cuéntanos tu objetivo y preparamos el plan estratégico de tu marca</LineReveal>
        </h2>
        <div className="hm-cta-row">
          <a className="hm-btn" href="/cotizar">Cotizar →</a>
          <a className="hm-btn-outline" href={waLink("¡Hola! Tengo una idea y quiero conversarla con Resuelto.")} data-loc="cierre" target="_blank" rel="noopener noreferrer">
            Hablemos por WhatsApp
          </a>
        </div>
        <p className="mt-8 font-body text-muted">
          Te respondemos en 1 día hábil. Mientras tanto, mira <a href="/casos" className="text-cream underline decoration-[#1A80FF] underline-offset-4">nuestros trabajos</a>
          {" "}y <a href="/servicios" className="text-cream underline decoration-[#1A80FF] underline-offset-4">los ocho servicios</a>.
        </p>
      </section>
    </div>
  );
}
