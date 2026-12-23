"use client";

/* Portafolio 02 · Soluciones interactivas.
   Es portafolio (lo que hicimos y lo que se puede lograr), no la landing del
   servicio. Cada proyecto usa la MISMA ficha visual: media, datos en bloques
   y el recorrido en miniaturas. Poco texto: que se entienda mirando.

   Para sumar un proyecto: agregar una entrada a PROYECTOS (imágenes en
   public/interactivas/). Los no vendidos van con estado "prototipo".
   Las maquetas 3D por rubro (MAQUETAS) se sumaron el 2026-12-22. */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SITE } from "@/lib/constants";

const BASE = "/interactivas";

type Media = { tipo: "video" | "img"; src: string; poster?: string; label: string };
type Proyecto = {
  id: string;
  estado: "vendido" | "prototipo";
  badge: string;
  nombre: string;
  linea: string;
  formato: "vertical" | "horizontal";
  media: Media[];
  ficha: { k: string; v: string }[];
  recorrido: { img: string; label: string }[];
};

const PROYECTOS: Proyecto[] = [
  {
    id: "livoltek",
    estado: "vendido",
    badge: "Caso real · Vendido y en uso",
    nombre: "Livoltek · Solar Island",
    linea: "El visitante arma un sistema solar con los equipos de Livoltek para encender cuatro casas.",
    formato: "vertical",
    media: [
      { tipo: "video", src: "livoltek-juego.mp4", poster: "livoltek-juego.jpg", label: "El juego" },
      { tipo: "video", src: "livoltek-stand.mp4", poster: "livoltek-stand.jpg", label: "En el stand de ExpoSolar" },
    ],
    ficha: [
      { k: "Dónde", v: "ExpoSolar 2026" },
      { k: "Pantalla", v: "Tótem táctil vertical" },
      { k: "Conexión", v: "Sin internet" },
      { k: "Objetivo", v: "Explicar el producto" },
    ],
    recorrido: [
      { img: "liv-1-inicio.jpg", label: "Toca para empezar" },
      { img: "liv-2-instala.jpg", label: "Instala los equipos" },
      { img: "liv-3-enciende.jpg", label: "Enciende las casas" },
      { img: "liv-4-casa.jpg", label: "Entra a la casa" },
      { img: "liv-5-ficha.jpg", label: "Abre la ficha técnica" },
    ],
  },
  {
    id: "fibrin",
    estado: "prototipo",
    badge: "Prototipo · Propuesta para WIN Internet",
    nombre: "Fibrín · Lima conectada",
    linea: "Fibrín cruza Lima para cambiar el cable viejo por fibra óptica.",
    formato: "horizontal",
    media: [{ tipo: "img", src: "fibrin-01-portada.jpg", label: "Portada del juego" }],
    ficha: [
      { k: "Dónde", v: "Stand de marca" },
      { k: "Pantalla", v: "Tablet táctil" },
      { k: "Conexión", v: "Sin internet" },
      { k: "Objetivo", v: "Atraer y retener" },
    ],
    recorrido: [
      { img: "fibrin-03-calle-combi.jpg", label: "Recorre la calle" },
      { img: "fibrin-04-azoteas-marana.jpg", label: "Salta las azoteas" },
      { img: "fib-coaxial.jpg", label: "Vence al Coaxial" },
      { img: "fibrin-07-final-pantalla.jpg", label: "Conecta la casa" },
    ],
  },
];

function Clip({ src, poster, label, sound = false }: { src: string; poster?: string; label: string; sound?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="pi-phone">
      <video ref={ref} src={src} poster={poster} muted={muted} loop playsInline preload="none" aria-label={label} />
      <figcaption>{label}</figcaption>
      {sound && (
        <button type="button" className="pi-sound" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Activar sonido" : "Silenciar"}>
          {muted ? "🔇 Activar sonido" : "🔊 Silenciar"}
        </button>
      )}
    </figure>
  );
}

function ProyectoCard({ p }: { p: Proyecto }) {
  return (
    <article className={`pi-proj ${p.formato}${p.estado === "vendido" ? " vendido" : ""}`}>
      <header className="pi-proj-head">
        <span className={`pi-badge${p.estado === "vendido" ? "" : " pi-badge-alt"}`}>{p.badge}</span>
        <h4>{p.nombre}</h4>
        <p>{p.linea}</p>
      </header>

      <div className="pi-proj-body">
        <div className="pi-proj-media">
          {p.media.map((m) =>
            m.tipo === "video" ? (
              <Clip key={m.src} src={`${BASE}/${m.src}`} poster={m.poster && `${BASE}/${m.poster}`} label={m.label} />
            ) : (
              <figure className="pi-wide" key={m.src}>
                <Image src={`${BASE}/${m.src}`} alt={`${p.nombre}: ${m.label}`} fill sizes="(max-width:900px) 100vw, 60vw" style={{ objectFit: "cover" }} />
                <figcaption>{m.label}</figcaption>
              </figure>
            ),
          )}
        </div>
        <dl className="pi-ficha">
          {p.ficha.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
        </dl>
      </div>

      <ol className="pi-reco" aria-label={`Cómo se juega ${p.nombre}`}>
        {p.recorrido.map((r, i) => (
          <li key={r.img}>
            <span className="pi-reco-img">
              <Image src={`${BASE}/${r.img}`} alt={r.label} fill sizes="(max-width:900px) 45vw, 20vw" style={{ objectFit: "cover" }} />
            </span>
            <b><em>{String(i + 1).padStart(2, "0")}</em>{r.label}</b>
          </li>
        ))}
      </ol>
    </article>
  );
}

/* Maquetas 3D interactivas (prototipos, 2026-12-22). Grabadas desde la app
   Godot que Manuel pasó en Drive ("Apps"). Video en /videos, preview en
   /videos/preview, póster en /images/portfolio/posters (misma convención que
   lib/portafolio.ts). Todas son prototipo: nunca presentarlas como vendidas. */
type Maqueta = { id: string; rubro: string; nombre: string; linea: string; formato: "vertical" | "horizontal" };
const MAQUETAS: Maqueta[] = [
  { id: "maqueta-hotel", rubro: "Hotelería", nombre: "Hotel solar", linea: "Entras a la recepción, apagas luces y ascensores, y el consumo baja en vivo.", formato: "vertical" },
  { id: "maqueta-supermercado", rubro: "Retail", nombre: "Supermercado", linea: "Vitrinas de frío, cajas y cargadores de autos en el estacionamiento.", formato: "vertical" },
  { id: "maqueta-parque-solar", rubro: "Energía", nombre: "Parque solar", linea: "Apagas filas de paneles y ves cómo cae lo que se vende a la red.", formato: "vertical" },
  { id: "maqueta-residencial", rubro: "Vivienda", nombre: "Casa conectada", linea: "TV, luces, batería y el auto cargando en la cochera.", formato: "vertical" },
  { id: "mapa-evento-pcc", rubro: "Eventos", nombre: "Mapa interactivo de feria", linea: "Tocas un número y la cámara vuela a esa zona del evento.", formato: "horizontal" },
  { id: "visor-modelos-3d", rubro: "Producto", nombre: "Visor de producto 3D", linea: "Giras y acercas el producto como si lo tuvieras en la mano.", formato: "horizontal" },
];

function MaquetaCard({ m }: { m: Maqueta }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className={`pi-mq ${m.formato}`}>
      <div className="pi-mq-media">
        <video
          ref={ref}
          src={`/videos/${m.id}.mp4`}
          poster={`/images/portfolio/posters/${m.id}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${m.nombre}: recorrido de la maqueta`}
        />
        <span className="pi-mq-tag">Prototipo</span>
      </div>
      <figcaption>
        <em>{m.rubro}</em>
        <b>{m.nombre}</b>
        <p>{m.linea}</p>
      </figcaption>
    </figure>
  );
}

const VERTICALES = [
  { n: "01", t: "Experiencia a medida", v: "Para explicar", d: "Una app o un juego construido alrededor de tu producto. El cliente toca, arma y entiende." },
  { n: "02", t: "Juego de activación", v: "Para atraer y retener", d: "Un juego rápido con tu marca para stands y BTL. La gente se detiene, juega y se queda." },
];

const APLICACIONES = [
  { t: "Stands y ferias", d: "Un tótem que detiene a la gente y abre la conversación." },
  { t: "Showroom", d: "El cliente prueba tu producto antes de comprarlo." },
  { t: "Visita comercial", d: "Tu vendedor lleva la demo en una tablet." },
  { t: "Capacitación", d: "Técnicos y vendedores aprenden jugando." },
  { t: "Campañas web", d: "El juego vive en un QR y registra a quien participa." },
  { t: "Eventos internos", d: "Una dinámica que la gente recuerda." },
];

const FORMATOS = ["Trivia y quiz", "Ruleta de sorteo", "Memoria", "Crucigrama", "Plataformas", "Corredor sin fin", "Naves", "Bloques que caen", "Configurador de producto", "Recorrido 360°"];

const PROCESO = [
  { t: "Objetivo", d: "Qué debe entender o hacer el visitante." },
  { t: "Mecánica", d: "Tu producto es parte de la jugada, no un logo pegado." },
  { t: "Prototipo probado", d: "Lo juegan personas reales antes del evento." },
  { t: "Montaje", d: "Listo en tótem, tablet o celular, y reutilizable." },
];

export default function PortafolioInteractivas() {
  return (
    <div className="pi" id="pf-panel-interactivas" role="tabpanel">
      {/* ── QUÉ ES ── */}
      <section className="container-base pi-intro">
        <div className="pi-intro-txt">
          <span className="pf-eyebrow">Portafolio 02 · Soluciones interactivas</span>
          <h2>Que tu cliente <span>toque</span> tu producto antes de comprarlo.</h2>
          <p className="pi-lead">
            Apps, juegos y experiencias táctiles hechas a la medida de tu negocio. Tu cliente entiende tu producto
            haciendo, no leyendo.
          </p>
          <div className="pi-verts">
            {VERTICALES.map((v) => (
              <div className="pi-vert" key={v.n}>
                <span className="pi-n">{v.n} · {v.v}</span>
                <b>{v.t}</b>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
        <Clip src={`${BASE}/apps-interactivas.mp4`} poster={`${BASE}/apps-interactivas.jpg`} label="Soluciones interactivas · Resuelto" sound />
      </section>

      {/* ── PROYECTOS — misma ficha visual para todos ── */}
      <section className="container-base pi-projs">
        <span className="pf-eyebrow">Proyectos</span>
        <h3 className="pi-h3">Lo que hicimos y lo que se puede construir.</h3>
        {PROYECTOS.map((p) => <ProyectoCard key={p.id} p={p} />)}

        <div className="pi-mqs">
          <span className="pi-badge pi-badge-alt">Prototipos · Maquetas 3D interactivas</span>
          <h4>La misma herramienta, para cualquier rubro.</h4>
          <p>Maquetas táctiles que funcionan sin internet. El cliente toca, enciende y apaga, y ve el resultado al instante.</p>
          <div className="pi-mq-grid">
            {MAQUETAS.filter((m) => m.formato === "vertical").map((m) => <MaquetaCard key={m.id} m={m} />)}
          </div>
          <div className="pi-mq-grid pi-mq-grid-h">
            {MAQUETAS.filter((m) => m.formato === "horizontal").map((m) => <MaquetaCard key={m.id} m={m} />)}
          </div>
        </div>

        <div className="pi-formatos">
          <b>Formatos listos para adaptar a tu marca</b>
          <div>{FORMATOS.map((f) => <i key={f}>{f}</i>)}</div>
        </div>
      </section>

      {/* ── CÓMO SE APLICA ── */}
      <section className="container-base pi-apps">
        <span className="pf-eyebrow">Cómo se aplica</span>
        <h3 className="pi-h3">Donde tu cliente tiene que entender algo rápido.</h3>
        <div className="pi-apps-grid">
          {APLICACIONES.map((a, i) => (
            <div className="pi-app" key={a.t}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{a.t}</b>
              <p>{a.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CÓMO LO HACEMOS ── */}
      <section className="container-base pi-proc">
        <span className="pf-eyebrow">Cómo lo hacemos</span>
        <div className="pi-proc-grid">
          {PROCESO.map((p, i) => (
            <div key={p.t}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
        <div className="pi-close">
          <p>¿Qué debería entender tu cliente en 30 segundos?</p>
          <a className="pf-btn" href={SITE.links.whatsapp} data-loc="portafolio-interactivas" target="_blank" rel="noopener noreferrer">
            Cuéntanos y lo diseñamos →
          </a>
        </div>
      </section>
    </div>
  );
}
