"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
} from "framer-motion";
import CasosReel from "@/components/CasosReel";
import { SITE } from "@/lib/constants";
import { AREAS, SERVICIOS, type AreaId } from "@/lib/servicios";
import { CLIENTES, logoAlto } from "@/lib/clientes";
import { eventoMeta } from "@/lib/meta/evento";

const EASE = [0.16, 1, 0.3, 1] as const;

function waLink(msg: string): string {
  return `${SITE.links.whatsapp}?text=${encodeURIComponent(msg)}`;
}

/* ── Revelado de línea con máscara (entrada tipo editorial premium).
   El observer va en el contenedor (siempre visible) y anima al hijo por
   variants — observar al hijo desplazado dentro de overflow:hidden nunca
   dispararía el IntersectionObserver. ── */
function LineReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.span
      // El título solo se desliza: siempre se lee, aunque la animación no se dispare.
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

/* ── Cifra de credenciales. Es fija: un contador que parte de 0 muestra datos falsos a media animación. ── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  return <span>{to.toLocaleString("en-US")}{suffix}</span>;
}

/* ── Botón magnético ── */
function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ── Iconos de los 4 principios ── */
function PrincipioIcon({ id }: { id: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (id) {
    case "velocidad":
      return <svg viewBox="0 0 24 24" {...p}><path d="M13 2L4.5 13.5h6L11 22l8.5-11.5h-6z" /></svg>;
    case "logistica":
      return <svg viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="8.5" /><path d="M5.5 5.5l13 13" opacity=".8" /><path d="M12 7.5v2M12 14.5v2M7.5 12h2M14.5 12h2" opacity=".45" /></svg>;
    case "motores":
      return <svg viewBox="0 0 24 24" {...p}><rect x="6" y="6" width="12" height="12" rx="2.5" /><path d="M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9h3.5M2.5 15h3.5M18 9h3.5M18 15h3.5" opacity=".65" /><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" /></svg>;
    case "respaldo":
      return <svg viewBox="0 0 24 24" {...p}><path d="M12 2.8l7.5 3v6.1c0 4.8-3.2 8.3-7.5 9.6-4.3-1.3-7.5-4.8-7.5-9.6V5.8z" /><path d="M8.8 12l2.2 2.2 4.4-4.6" /></svg>;
    default:
      return null;
  }
}

const AREA_DIFERENCIA: Record<AreaId, string> = {
  1: "Posicionamiento SEO, campañas en Google, Meta y TikTok, páginas web y tiendas virtuales que trabajan juntos para conseguirte más consultas. Cada mes medimos de dónde llegan.",
  2: "Spots con IA, la cobertura audiovisual de tus eventos y videojuegos para tu stand.",
  3: "Tu equipo aprende a crear soluciones con IA para su propio trabajo.",
};

const CONSTANTES = [
  { n: "1", t: "Un solo equipo, de principio a fin" },
  { n: "2", t: "Apruebas antes de producir" },
  { n: "3", t: "Reportes que entiendes y te ayudan a decidir" },
];

// Una sola línea —el criterio— atraviesa la sección y de ella cuelgan las
// tres áreas. Todo a la vista, sin pestañas ni rotación automática.
function DiferenciaServicios() {
  const areas: AreaId[] = [1, 2, 3];

  return (
    <section className="container-base hm-section">
      <div className="hm-section-head">
        <div>
          <span className="hm-eyebrow">Qué hacemos y en qué nos diferenciamos</span>
          <h2>
            <LineReveal>Un solo equipo de marketing y publicidad con IA</LineReveal>{" "}
            <LineReveal delay={0.12}><span className="hm-grad">para planificar, producir y medir</span></LineReveal>
          </h2>
        </div>
        <p>
          Spots publicitarios con inteligencia artificial, páginas web, SEO, campañas en Google, Meta y TikTok, eventos,
          videojuegos y capacitación. Contratas uno o los combinas en un solo plan. Trabajamos con empresas de
          telecomunicaciones, energía, iluminación y otros rubros que quieren vender más.
        </p>
      </div>

      <div className="hm-dif">
        <div className="hm-dif-eje">
          <span className="hm-dif-linea" />
          <span className="hm-dif-eje-label">Criterio</span>
        </div>

        <div className="hm-dif-cols">
          {areas.map((a, i) => (
            <motion.div
              key={a}
              className="hm-dif-col"
              initial={{ y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.12, ease: EASE }}
            >
              <span className="hm-dif-n">{AREAS[a].n}</span>
              <h3>{AREAS[a].nombre}</h3>
              <p>{AREA_DIFERENCIA[a]}</p>
              <ul>
                {SERVICIOS.filter((s) => s.area === a).map((s) => (
                  <li key={s.id}>
                    <a href={`/servicios/${s.id}`}>
                      {s.title} <i>→</i>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="hm-dif-const">
          {CONSTANTES.map((c) => (
            <span key={c.n}><b>{c.n}</b>{c.t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICIOS_PORTADA = [
  { id: "spot-publicitario-ia", t: "Spot con IA" },
  { id: "diseno-paginas-web", t: "Páginas web" },
  { id: "tienda-virtual", t: "Tienda virtual" },
  { id: "google-ads", t: "Google, Meta y TikTok Ads" },
  { id: "posicionamiento-seo", t: "SEO" },
  { id: "eventos-corporativos", t: "Eventos y ferias" },
  { id: "videojuegos-a-medida", t: "Videojuegos" },
  { id: "capacitacion-ia", t: "Capacitación en IA" },
];

export default function Home({
  guias = [],
}: {
  guias?: { slug: string; titulo: string; resumen: string; poster: string }[];
}) {
  const heroRef = useRef<HTMLElement>(null);
  const metodoRef = useRef<HTMLDivElement>(null);

  // Parallax del watermark y del glow del hero
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const wmY = useTransform(heroProg, [0, 1], ["0%", "38%"]);
  const heroFade = useTransform(heroProg, [0, 0.75], [1, 0]);

  // Línea de progreso del método
  const { scrollYProgress: metodoProg } = useScroll({ target: metodoRef, offset: ["start 75%", "end 55%"] });
  const metodoLine = useSpring(metodoProg, { stiffness: 90, damping: 24 });

  return (
    <div className="hm">
      {/* Grain cinematográfico global */}
      <div className="hm-grain" aria-hidden="true" />

      {/* ── HERO — el manifiesto ── */}
      <header className="hm-hero" ref={heroRef}>
        <div className="hm-glow hm-glow-1" />
        <div className="hm-glow hm-glow-2" />
        <div className="hm-grid-tex" aria-hidden="true" />
        <motion.span className="hm-watermark" aria-hidden="true" style={{ y: wmY }}>
          RESUELTO
        </motion.span>

        <motion.div className="container-base" style={{ position: "relative", zIndex: 2, opacity: heroFade }}>
          <div
            className="hm-eyebrow-wrap lg-entra"
            style={{ ["--lg-d" as string]: "0.07s" }}
          >
            <span className="hm-eyebrow-line" aria-hidden="true" />
            <span className="hm-eyebrow-text">Estrategia, producción y resultados medidos</span>
          </div>

          <h1 className="hm-h1">
            <LineaTitulo delay={0.05}>Agencia de marketing</LineaTitulo>{" "}
            <LineaTitulo delay={0.12}>y publicidad con IA</LineaTitulo>{" "}
            <LineaTitulo delay={0.2}><span className="hm-grad">desde tu spot publicitario</span></LineaTitulo>{" "}
            <LineaTitulo delay={0.28}><span className="hm-grad">hasta tus campañas de anuncios</span></LineaTitulo>
          </h1>

          <p
            className="hm-sub lg-entra"
            style={{ ["--lg-d" as string]: "0.47s" }}
          >
            Somos una agencia de marketing y publicidad con IA. Creamos spots con inteligencia
            artificial sin set ni rodaje, y apruebas cada escena antes de producirla. El mismo equipo se encarga de
            la estrategia comercial de tu empresa, con tu web, el SEO y las campañas en Google, Meta y TikTok.
          </p>

          <div
            className="hm-cta-row lg-entra"
            style={{ ["--lg-d" as string]: "0.55s" }}
          >
            <Magnetic>
              {/* El formulario es la puerta principal y WhatsApp la segunda (Roberth, 16-nov-2026) */}
              <a className="hm-btn" href="/cotizar">Cotizar →</a>
            </Magnetic>
            <Magnetic>
              <a className="hm-btn-outline" href={waLink("Hola, vi su página web y quisiera cotizar mi proyecto.")} data-loc="hero" target="_blank" rel="noopener noreferrer">
                Hablar por WhatsApp
              </a>
            </Magnetic>
          </div>

          {/* Los ocho servicios a la vista, cada uno con enlace a su página */}
          <nav
            className="hm-servicios lg-entra"
            aria-label="Servicios"
            style={{ ["--lg-d" as string]: "0.62s" }}
          >
            {SERVICIOS_PORTADA.map((s) => (
              <a key={s.id} href={`/servicios/${s.id}`}>{s.t}</a>
            ))}
          </nav>
        </motion.div>

      </header>

      {/* ── CASOS DE ÉXITO ── */}
      <section className="container-base hm-section">
        <div className="hm-section-head">
          <div>
            <span className="hm-eyebrow">Casos de éxito</span>
            <h2>
              <LineReveal>Spots con IA y campañas</LineReveal>{" "}
              <LineReveal delay={0.12}><span className="hm-grad">que hicimos para WIN, Hexing y Wellmax</span></LineReveal>
            </h2>
          </div>
          <p>Elige una pieza para verla o <a href="/casos#casos-de-exito" className="text-cream underline decoration-[#1A80FF] underline-offset-4">lee los casos</a>, con lo que necesitaba cada cliente.</p>
        </div>
        <CasosReel />
        <p className="hm-clientes-title">Nuestros clientes</p>
        <div className="hm-clientes" aria-label="Nuestros clientes">
          {CLIENTES.map((l) => (
            <span key={l.name} className="hm-cliente">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.name} loading="lazy" style={{ "--h": `${logoAlto(l)}px` } as React.CSSProperties} />
            </span>
          ))}
        </div>
      </section>

      {/* ── VSL — Video Sales Letter ── */}
      <section className="container-base hm-section hm-vsl-section">
        <motion.div
          initial={{ y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="hm-vsl-wrap"
        >
          <div className="hm-vsl-frame">
            {/* "Qué hacemos" en YouTube: el iframe carga solo al dar play (página liviana) */}
            <VslYoutube id="Ez5gqVSqSdU" title="Resuelto · Qué hacemos" />
          </div>
        </motion.div>

        {/* Credenciales con count-up */}
        <motion.div
          className="hm-cred"
          initial={false}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span><b><Counter to={3} suffix="+" /></b> años con WIN Internet</span>
          <i />
          <span><b><Counter to={99} suffix="+" /></b> piezas para WIN</span>
          <i />
          <span><b>2.5M+</b> vistas al año en el TikTok de WIN</span>
          <i />
          <span className="hm-cred-ag">Parte de nuestro equipo trabajó en TBWA y Fahrenheit DDB</span>
        </motion.div>

      </section>

      {/* ── SERVICIOS: CÓMO NOS DIFERENCIAMOS ── */}
      <DiferenciaServicios />

      {/* ── GUÍAS: lo que se busca antes de contratar ── */}
      {guias.length > 0 && (
        <section className="container-base hm-section">
          <div className="hm-section-head">
            <h2>Noticias de marketing y publicidad con IA para decidir en qué invertir</h2>
            <p>Cómo se hace un spot con inteligencia artificial, qué herramientas usamos y cuánto cuestan un spot y una página web. <a href="/noticias" className="text-cream underline decoration-[#1A80FF] underline-offset-4">Ver todas las noticias</a></p>
          </div>
          <div className="gu-lista" style={{ marginTop: 40 }}>
            {guias.map((g) => (
              <a key={g.slug} href={`/noticias/${g.slug}`} className="gu-tarjeta">
                <span className="gu-tarjeta-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.poster} alt="" loading="lazy" style={{ width: "100%", height: "100%" }} />
                </span>
                <h3>{g.titulo}</h3>
                <p>{g.resumen}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA FINAL ── */}
      <section className="hm-cta">
        <div className="hm-glow-cta" />
        <div className="container-base" style={{ position: "relative", zIndex: 2 }}>
          <h2>
            <LineReveal>Cuéntanos qué quieres lograr</LineReveal>{" "}
            <LineReveal delay={0.12}><span className="hm-grad">y te marcamos el camino</span></LineReveal>
          </h2>
          <motion.p
            initial={{ y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          >
            Definimos la estrategia y las palabras clave de tu marca, ponemos en marcha las piezas y las campañas, y las optimizamos con reportes que te enseñamos a leer. Te respondemos en 1 día hábil.
          </motion.p>
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
          >
            <div className="hm-cta-row" style={{ justifyContent: "center" }}>
              <Magnetic>
                <a className="hm-btn hm-btn-lg" href="/cotizar">Cotizar →</a>
              </Magnetic>
              <Magnetic>
                <a className="hm-btn-outline" href={waLink("Hola, vi su página web y quisiera cotizar mi proyecto.")} data-loc="cierre" target="_blank" rel="noopener noreferrer">
                  Hablar por WhatsApp
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

/* YouTube liviano: miniatura + botón; el iframe recién se monta al hacer clic */
function VslYoutube({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      className="hm-vsl-yt"
      aria-label={`Reproducir: ${title}`}
      onClick={() => {
        setOn(true);
        eventoMeta("ViewContent", { contentName: "Inicio · VSL general" });
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" loading="eager" />
      <span className="hm-vsl-yt-play" aria-hidden="true" />
    </button>
  );
}
