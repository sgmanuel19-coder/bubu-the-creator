"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import CasosReel from "@/components/nuevos/CasosReel";
import CasosEnlaces from "@/components/nuevos/CasosEnlaces";
import PortafolioInteractivas from "@/components/PortafolioInteractivas";
import PortafolioWebs from "@/components/nuevos/PortafolioWebs";
import { SITE } from "@/lib/nuevos/constants";
import { CLIENTES, logoAlto } from "@/lib/clientes";
import {
  CHAPTERS,
  TRADITIONAL_CHAPTERS,
  DESIGN_IMAGES,
  embedSrc,
  isVideoFile,
  autoThumb,
  previewSrc,
  type Chapter,
  type Piece,
  type ImagePiece,
} from "@/lib/nuevos/portafolio";

// sizes tuned a la grilla densa de 5/4/3/2 columnas (ver breakpoints en globals.css)
const GRID_SIZES = "(max-width:560px) 50vw, (max-width:900px) 33vw, (max-width:1100px) 25vw, 20vw";
const DESIGN_SIZES = "(max-width:560px) 45vw, (max-width:900px) 30vw, 250px";

const BLUE = "#1A80FF";


const PlayIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 18, height: 18, fill: BLUE, marginLeft: 3 }}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const ZoomIcon = () => (
  <svg viewBox="0 0 24 24" style={{ width: 18, height: 18, fill: "none", stroke: BLUE, strokeWidth: 2 }}>
    <circle cx="11" cy="11" r="7" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// ── Modo liviano: sin autoplay si el usuario pidió menos movimiento o
//    está ahorrando datos. Cae a la miniatura estática de siempre. ──
function useLiteMode() {
  const [lite, setLite] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const read = () => setLite(mq.matches || conn?.saveData === true);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  return lite;
}

// ── ¿El elemento está a la vista? Con esto solo se descargan y reproducen
//    los clips que el visitante realmente tiene en pantalla. ──
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold,
      rootMargin: "80px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ── Presupuesto de reproducción ────────────────────────────────────
// Sin tope, una grilla de 5 columnas llega a decodificar 10-14 clips a la
// vez y el scroll se traba en equipos de gama media. Solo corren los
// primeros que entran en cuadro; los demás esperan turno mostrando su
// póster, y toman el cupo apenas se libera uno.
const MAX_CLIPS = 6;

/* Dos presupuestos independientes: la intro 3D y la galería nunca comparten
   pantalla, así que sumar sus cupos no aumenta cuántos clips se decodifican
   a la vez. Con un cupo único, la intro dejaba la mitad de sus piezas
   congeladas en el póster y se veía rota. */
function crearPresupuesto(max: number) {
  let active = 0;
  const waiting = new Set<() => void>();
  return {
    acquire(grant: () => void) {
      if (active < max) {
        active++;
        return true;
      }
      waiting.add(grant);
      return false;
    },
    release(grant: () => void) {
      // Si seguía en la cola nunca ocupó cupo: alcanza con sacarlo.
      if (waiting.delete(grant)) return;
      active--;
      const next = waiting.values().next();
      if (!next.done) {
        waiting.delete(next.value);
        active++;
        next.value();
      }
    },
  };
}

const clipBudget = crearPresupuesto(MAX_CLIPS);

// ── Tarjeta de video: el clip corre solo, en silencio y en bucle (como un gif).
//    Clic abre el master completo con audio y controles en el lightbox. ──
function GalleryCard({
  piece,
  index,
  onOpen,
  iaBadge = true,
  paused = false,
}: {
  piece: Piece;
  index: number;
  onOpen: (p: Piece) => void;
  iaBadge?: boolean;
  paused?: boolean;
}) {
  const thumb = autoThumb(piece);
  const preview = previewSrc(piece);
  const clickable = Boolean(piece.url);
  const lite = useLiteMode();

  const { ref, inView } = useInView<HTMLButtonElement>(0.2);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Una vez montado el <video> lo dejamos montado: al volver a scrollear
  // el clip ya está en caché y arranca instantáneo.
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  const wantPlay = inView && !lite && !paused && Boolean(preview);
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    if (!wantPlay) return;
    const grant = () => setGranted(true);
    if (clipBudget.acquire(grant)) setGranted(true);
    return () => {
      clipBudget.release(grant);
      setGranted(false);
    };
  }, [wantPlay]);

  const shouldPlay = wantPlay && granted;

  useEffect(() => {
    if (shouldPlay) setMounted(true);
  }, [shouldPlay]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }, [shouldPlay, mounted]);

  return (
    <button
      ref={ref}
      type="button"
      className={`pf-card${clickable ? "" : " pf-card-empty"}${playing ? " pf-card-live" : ""}${seen ? " in" : ""}`}
      style={{
        aspectRatio: "1/1",
        animationDelay: `${(index % 5) * 0.05}s`,
      }}
      onClick={() => clickable && onOpen(piece)}
      aria-label={clickable ? `Reproducir: ${piece.label} · ${piece.client}` : "Espacio disponible"}
    >
      {iaBadge && <span className="pf-ia">Hecho con IA</span>}
      {thumb ? (
        <Image src={thumb} alt={`${piece.label} · ${piece.client}`} fill sizes={GRID_SIZES}
          style={{ objectFit: "cover" }} loading="lazy" />
      ) : clickable ? (
        <div className="pf-card-grad" />
      ) : null}

      {mounted && preview && (
        <video
          ref={videoRef}
          className="pf-card-video"
          src={preview}
          muted
          loop
          playsInline
          autoPlay
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
          disablePictureInPicture
          onPlaying={() => setPlaying(true)}
        />
      )}

      <span className="pf-card-play"><PlayIcon /></span>
      {clickable && <span className="pf-card-hint">Ver completo</span>}
      <div className="pf-tag">
        <b>{piece.label}</b>
        <span>{piece.url ? piece.client : "+ agregar"}</span>
      </div>
    </button>
  );
}

// ── Carrusel de diseño: dos líneas que corren en sentidos opuestos.
//    Cada fila se triplica para que el bucle no deje hueco ni en monitores
//    anchos (la animación recorre un tercio del track y vuelve a empezar,
//    así que el corte nunca entra en pantalla). Pasar el mouse frena solo
//    la fila que estás mirando, para poder hacer clic sin perseguir la pieza.
function DesignMarquee({ images, onOpen }: { images: ImagePiece[]; onOpen: (p: ImagePiece) => void }) {
  const half = Math.ceil(images.length / 2);
  const rows = [images.slice(0, half), images.slice(half)];
  // Fuera de cuadro las dos cintas se frenan: son 42 imágenes desplazándose
  // y no tiene sentido pagar ese trabajo mientras nadie las mira.
  const { ref, inView } = useInView<HTMLDivElement>(0);

  return (
    <div className={`pf-dstrip${inView ? "" : " paused"}`} ref={ref}>
      {rows.map((row, r) => (
        <div className="pf-dstrip-row" key={r}>
          <div className={`pf-dstrip-track${r === 1 ? " rev" : ""}`}>
            {[0, 1, 2].map((rep) =>
              row.map((img, i) => (
                <button
                  type="button"
                  className="pf-ds-item"
                  key={`${r}-${rep}-${i}`}
                  onClick={() => img.src && onOpen(img)}
                  // Las copias 2 y 3 son decorativas: el lector de pantalla
                  // solo debería encontrar cada pieza una vez.
                  aria-hidden={rep > 0}
                  tabIndex={rep > 0 ? -1 : undefined}
                  aria-label={`Ver pieza de diseño ${i + 1}`}
                >
                  <Image src={img.src as string} alt={rep === 0 ? img.label : ""} fill
                    sizes={DESIGN_SIZES} style={{ objectFit: "cover" }} loading="lazy" />
                  <span className="pf-ds-zoom"><ZoomIcon /></span>
                </button>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Escala de precio: por qué dos piezas no cuestan igual. Va antes del
//    archivo, cuando el visitante ya vio el trabajo y la pregunta que le
//    queda es cuánto sale.
//
//    El gráfico son TRES PIEZAS REALES del portafolio con lo que costó cada
//    una. Todo empieza igual — idea, guion y dirección nuestros —; lo que
//    mueve el precio es cuántas rondas de generación hacen falta hasta que
//    salga exactamente lo que se buscaba.
const ESCALA = [
  {
    n: "01",
    src: "/videos/preview/comercial-09.mp4",
    poster: "/images/portfolio/posters/comercial-09.jpg",
    tipo: "Una escena, un personaje",
    rondas: "1 o 2 rondas",
    linea: "Queda bien en las primeras versiones. Es lo más rápido de producir.",
  },
  {
    n: "02",
    src: "/videos/preview/comercial-08.mp4",
    poster: "/images/portfolio/posters/comercial-08.jpg",
    tipo: "Un producto real",
    rondas: "4 a 6 rondas",
    linea: "Tu producto tiene que verse idéntico en cada toma. Cada ajuste es volver a generar.",
  },
  {
    n: "03",
    src: "/videos/preview/comercial-01.mp4",
    poster: "/images/portfolio/posters/comercial-01.jpg",
    tipo: "Una historia con personajes",
    rondas: "12 rondas o más",
    linea: "Varias escenas y épocas, con el mismo protagonista reconocible en todas.",
  },
];

// Las tres piezas tienen proporción distinta (9:16, 4:3 y 16:9). En vez de
// recortarlas a una común, el clip va completo sobre una copia suya
// desenfocada: se ve la pieza tal como se entregó y la tarjeta igual queda
// pareja con las otras dos.
function LevelClip({ src, poster, play }: { src: string; poster: string; play: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (play) setMounted(true);
  }, [play]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (play) v.play().catch(() => {});
    else v.pause();
  }, [play, mounted]);

  return (
    <div className="pf-lv-shot">
      <Image src={poster} alt="" fill sizes="(max-width:900px) 90vw, 420px"
        className="pf-lv-blur" aria-hidden="true" />
      {mounted && (
        <video ref={videoRef} className="pf-lv-clip" src={src} muted loop playsInline
          autoPlay preload="none" tabIndex={-1} aria-hidden="true" disablePictureInPicture />
      )}
    </div>
  );
}

// Tarjeta de nivel. La luz que sigue al cursor se escribe como variables CSS
// directamente sobre el nodo: mover el mouse no re-renderiza nada de React.
function LevelCard({
  s,
  live,
}: {
  s: (typeof ESCALA)[number];
  live: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <article className="pf-lv" ref={ref} onMouseMove={onMove}>
      <LevelClip src={s.src} poster={s.poster} play={live} />
      <h3 className="pf-lv-tipo">{s.tipo}</h3>
      <div className="pf-lv-head">
        <span className="pf-lv-rondas">{s.rondas}</span>
      </div>
      <p>{s.linea}</p>
    </article>
  );
}

function EscalaExactitud() {
  // Retráctil y cerrada por arranque: quien viene a ver trabajo no se topa
  // con un bloque de precios, y quien se está preguntando cuánto sale lo
  // abre. Los clips solo se descargan cuando se abre.
  const { ref, inView } = useInView<HTMLElement>(0);
  const [open, setOpen] = useState(false);
  const live = inView && open;

  return (
    <section className={`container-base pf-scale${live ? " on" : ""}`} ref={ref}>
      {/* Cerrado no es un bloque: es una hairline con un botón chico al
          centro. Quien vino a ver trabajo casi ni lo registra; quien se está
          preguntando cuánto sale lo encuentra. */}
      <div className="pf-scale-hint">
        <button
          type="button"
          className={`pf-scale-pill${open ? " open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="escala-precio"
        >
          <span>Qué mueve el precio de un spot</span>
          <i aria-hidden="true" />
        </button>
      </div>

      {/* grid-template-rows 0fr→1fr: se despliega con la altura real del
          contenido, sin medirla a mano ni fijar un max-height inventado. */}
      <div className="pf-scale-wrap" id="escala-precio" data-open={open}>
        <div className="pf-scale-inner pf-scale-panel">
          <p className="pf-scale-lead">
            La idea, el guion y la dirección van siempre. Lo que más cambia de un spot a otro es
            <strong> cuántas veces hay que volver a generar cada toma</strong> hasta que quede como se
            aprobó. También cuentan la duración, los personajes y la música.
          </p>

          {/* Eje de exactitud. Ata las tres piezas: los puntos usan la MISMA
              grilla que las tarjetas, así cada uno cae centrado sobre la suya
              y se lee de un vistazo que el precio sube con la exigencia. */}
          <div className="pf-exact" aria-hidden="true">
            <div className="pf-exact-top">
              <span>Menos exactitud<i>la IA propone</i></span>
              <span>Más exactitud<i>todo definido</i></span>
            </div>
            <div className="pf-exact-rail">
              <span className="pf-exact-fill" />
              <div className="pf-exact-dots">
                <i /><i /><i />
              </div>
            </div>
          </div>

          <div className="pf-scale-grid">
            {ESCALA.map((s) => (
              <LevelCard key={s.n} s={s} live={live} />
            ))}
          </div>

          <div className="pf-scale-foot">
            <p className="pf-scale-note">
              Cuéntanos tu idea y preparamos una propuesta para tu proyecto.{" "}
              <a href="/noticias/cuanto-cuesta-un-spot-publicitario" className="underline underline-offset-4">Lee la guía de precios de un spot</a>.
            </p>
            {/* Va al formulario, que guarda de qué campaña llegó. */}
            <a
              className="pf-scale-cta"
              href="/cotizar"
            >
              Cotizar mi proyecto <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Agrupa las piezas por marca conservando el orden de aparición. Solo se
// usa cuando el capítulo tiene más de una marca: si todas comparten cliente,
// un encabezado repetido no aporta nada y se muestra la grilla de siempre.
function agruparPorMarca(pieces: Piece[]) {
  const orden: string[] = [];
  const mapa = new Map<string, Piece[]>();
  for (const p of pieces) {
    if (!mapa.has(p.client)) {
      mapa.set(p.client, []);
      orden.push(p.client);
    }
    mapa.get(p.client)!.push(p);
  }
  return orden.map((marca) => ({ marca, piezas: mapa.get(marca)! }));
}

// ── Capítulos en acordeón: cada categoría es un recuadro grande que se
//    toca entero (no pastillas chicas que nadie entiende que se presionan).
//    Uno abierto a la vez; el resto queda como una lista limpia que se
//    escanea de arriba abajo: número, nombre, una línea y la vista previa. ──
function ChapterAccordion({
  chapters,
  onOpen,
  iaBadge = true,
  cream = false,
  paused = false,
  eyebrow,
  title,
}: {
  chapters: Chapter[];
  onOpen: (p: Piece) => void;
  iaBadge?: boolean;
  cream?: boolean;
  paused?: boolean;
  eyebrow?: string;
  title?: ReactNode;
}) {
  const [abierto, setAbierto] = useState<string | null>(chapters[0]?.id ?? null);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const toggle = useCallback((id: string) => {
    setAbierto((cur) => {
      const next = cur === id ? null : id;
      if (next) {
        // Al abrir, el encabezado sube a la vista para que el contenido no
        // aparezca fuera de pantalla cuando se cierra uno más largo arriba.
        requestAnimationFrame(() => {
          const el = refs.current[next];
          if (el && el.getBoundingClientRect().top < 60) {
            window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
          }
        });
      }
      return next;
    });
  }, []);

  return (
    <>
      {eyebrow && (
        <div className="pf-gal-head">
          <div>
            <span className={`pf-eyebrow${cream ? " pf-eyebrow-cream" : ""}`}>{eyebrow}</span>
            {title && <h2>{title}</h2>}
          </div>
        </div>
      )}

      <div className={`pf-acc${cream ? " pf-acc-cream" : ""}`}>
        {chapters.map((ch) => {
          const on = abierto === ch.id;
          const grupos = agruparPorMarca(ch.pieces);
          // Vista previa variada: primero una pieza por marca, luego el resto.
          const primeras = grupos.map((g) => g.piezas[0]);
          const vistas = [...primeras, ...ch.pieces.filter((p) => !primeras.includes(p))]
            .map((p) => autoThumb(p)).filter(Boolean).slice(0, 4) as string[];
          return (
            <section
              className={`pf-acc-item${on ? " on" : ""}`}
              key={ch.id}
              ref={(el) => { refs.current[ch.id] = el; }}
            >
              <button
                type="button"
                className="pf-acc-head"
                aria-expanded={on}
                aria-controls={`pf-acc-${ch.id}`}
                onClick={() => toggle(ch.id)}
              >
                <span className="pf-acc-n">{ch.n}</span>
                <span className="pf-acc-txt">
                  <b>{ch.title}</b>
                  <span>{ch.desc}</span>
                </span>
                <span className="pf-acc-meta">
                  {ch.pieces.length} piezas
                </span>
                <span className="pf-acc-thumbs" aria-hidden="true">
                  {vistas.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={src} alt="" loading="lazy" />
                  ))}
                </span>
                <span className="pf-acc-ico" aria-hidden="true">{on ? "−" : "+"}</span>
              </button>

              {on && (
                <div className="pf-acc-body" id={`pf-acc-${ch.id}`}>
                  {grupos.length > 1 ? (
                    <div className="pf-marcas">
                      {grupos.map((g) => (
                        <section className="pf-marca" key={g.marca}>
                          <header className="pf-marca-head">
                            <b>{g.marca}</b>
                            <span>{g.piezas.length} {g.piezas.length === 1 ? "pieza" : "piezas"}</span>
                          </header>
                          <div className="pf-marca-tiras">
                            {g.piezas.map((p, i) => (
                              <GalleryCard key={`${ch.id}-${g.marca}-${i}`} piece={p} index={i}
                                onOpen={onOpen} iaBadge={iaBadge} paused={paused} />
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="pf-marca-tiras pf-tiras-solas">
                      {ch.pieces.map((p, i) => (
                        <GalleryCard key={`${ch.id}-${i}`} piece={p} index={i} onOpen={onOpen} iaBadge={iaBadge} paused={paused} />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

// ── Lightbox de video: reproduce la pieza en grande ──────────
function Lightbox({ piece, onClose }: { piece: Piece; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const src = embedSrc(piece.url);

  return (
    <div className="pf-lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={piece.label}>
      <button className="pf-lb-close" onClick={onClose} aria-label="Cerrar">✕</button>
      <div
        className={`pf-lb-player${piece.wide ? " pf-lb-wide" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {isVideoFile(piece.url) ? (
          <video src={piece.url as string} controls autoPlay playsInline
            style={{ width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
        ) : src ? (
          <iframe src={src} allowFullScreen scrolling="no" allow="autoplay; encrypted-media"
            style={{ width: "100%", height: "100%", border: 0, background: "#000" }} />
        ) : null}
        <div className="pf-lb-info">
          <b>{piece.label}</b>
          <span>{piece.client}</span>
        </div>
      </div>
    </div>
  );
}

// ── Lightbox de imagen: agranda la pieza gráfica ─────────────
function ImageLightbox({ piece, onClose }: { piece: ImagePiece; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="pf-lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={piece.label}>
      <button className="pf-lb-close" onClick={onClose} aria-label="Cerrar">✕</button>
      <div className="pf-lb-image-wrap" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={piece.src as string} alt={piece.label} className="pf-lb-image" />
      </div>
    </div>
  );
}

/* ── Los tres portafolios. El de audiovisual es el que ya existía; los otros
   dos se diseñan después (por ahora muestran un panel "en preparación"). ── */
type PortafolioId = "audiovisual" | "interactivas" | "web";

const PORTAFOLIOS: { id: PortafolioId; n: string; title: string; desc: string; tags: string[] }[] = [
  {
    id: "audiovisual",
    n: "01",
    title: "Spots y videos con IA",
    desc: "Comerciales, videos de producto, videos con personas creadas con IA y diseño gráfico.",
    tags: ["Spots con IA", "Video de producto", "Diseño gráfico"],
  },
  {
    id: "interactivas",
    n: "02",
    title: "Videojuegos y experiencias para stands",
    desc: "Videojuegos, experiencias para stands y piezas que el público toca y usa.",
    tags: ["Videojuegos de marca", "Stands", "Activaciones"],
  },
  {
    id: "web",
    n: "03",
    title: "Diseño de páginas web y catálogos",
    desc: "Diseños de tiendas, catálogos y cartas digitales para distintos rubros.",
    tags: ["Tiendas", "Catálogos", "Carta digital"],
  },
];

function PortafolioSelector({ active, onSelect }: { active: PortafolioId; onSelect: (id: PortafolioId) => void }) {
  return (
    <section className="container-base pf-sel-wrap" id="portafolios" aria-label="Elige un portafolio">
      <span className="pf-eyebrow">Elige qué quieres ver</span>
      <div className="pf-sel" role="tablist">
        {PORTAFOLIOS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            aria-controls={`pf-panel-${p.id}`}
            className={`pf-sel-card${active === p.id ? " on" : ""}`}
            onClick={() => onSelect(p.id)}
          >
            <span className="pf-sel-n">{p.n}</span>
            <b>{p.title}</b>
            <p>{p.desc}</p>
            <span className="pf-sel-tags">
              {p.tags.map((t) => <i key={t}>{t}</i>)}
            </span>
            <span className="pf-sel-go">{active === p.id ? "Viendo ahora" : "Ver portafolio →"}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

// Quien llega con /casos?portafolio=web debe leer sobre webs, no sobre spots.
const CABECERA: Partial<Record<PortafolioId, { a: string; b: string; texto: ReactNode }>> = {
  web: {
    a: "Páginas web que hicimos,", b: "y qué trajeron.",
    texto: (
      <>
        La de <strong>ANDET Solar</strong> pasó de 0 a 70 clics orgánicos al mes desde Google en las
        primeras semanas. <a href="/casos/andet-solar">Lee el caso</a> o mira más abajo
        los demás diseños.
      </>
    ),
  },
};

export default function Portafolio() {
  const [open, setOpen] = useState<Piece | null>(null);
  const [openImage, setOpenImage] = useState<ImagePiece | null>(null);
  const anyOpen = Boolean(open || openImage);
  const [activo, setActivo] = useState<PortafolioId>("audiovisual");

  // Permite enlazar directo a un portafolio: /casos?portafolio=web
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("portafolio");
    if (q && q !== "audiovisual" && PORTAFOLIOS.some((p) => p.id === q)) {
      setActivo(q as PortafolioId);
    }
  }, []);

  const cab = CABECERA[activo];

  const elegir = useCallback((id: PortafolioId) => {
    setActivo(id);
    const url = new URL(window.location.href);
    if (id === "audiovisual") url.searchParams.delete("portafolio");
    else url.searchParams.set("portafolio", id);
    window.history.replaceState(null, "", url);
  }, []);

  return (
    <div className="pf">
      {/* ── HERO — video de fondo con texto superpuesto ── */}
      <header className="pf-hero pf-hero-video-mode">
        <video className="pf-hero-video" src="/videos/portafolio-hero-v2.mp4"
          poster="/images/portfolio/posters/portafolio-hero.jpg"
          autoPlay muted loop playsInline preload="metadata" />
        <div className="pf-hero-shade" />
        <div className="container-base" style={{ position: "relative", zIndex: 2 }}>
          <span className="pf-eyebrow">Casos · Resuelto</span>
          <h1 className="pf-h1">
            {cab?.a ?? "Spots con IA, videojuegos y eventos"}{" "}<br /><span className="pf-ia-text">{cab?.b ?? "que creamos para WIN, Hexing y Wellmax"}</span>
          </h1>
          {cab && <p className="pf-sub">{cab.texto}</p>}
          <p className="pf-sub" hidden={Boolean(cab)}>
            Nuestro portafolio de marketing y publicidad con IA muestra cómo ayudamos a empresas de
            telecomunicaciones, energía e iluminación a que sus clientes entiendan lo que venden y las elijan. Un
            mismo equipo hace la estrategia, produce cada pieza y explica los resultados. En cada caso lees qué necesitaba la empresa, qué solución creamos
            y qué se logró.
          </p>

          {/* stats */}
          <div className="pf-stats pf-stats-3">
            {[
              { v: "+2.5M", l: "vistas al año en TikTok con WIN" },
              { v: "+2.5M", l: "vistas para Redondos, trabajo anterior del equipo" },
              { v: "+300", l: "piezas para Wong, trabajo anterior del equipo" },
            ].map((s) => (
              <div key={s.l}><b>{s.v}</b><span>{s.l}</span></div>
            ))}
          </div>
        </div>
      </header>

      {/* ── CLIENTES — los mismos logos reales del inicio (lib/clientes.ts),
          antes de todo el trabajo ── */}
      <div className="container-base pf-clientes-wrap">
        <p className="pf-clientes-title">Nuestros clientes</p>
        <div className="hm-clientes pf-clientes" aria-label="Nuestros clientes">
          {CLIENTES.map((l) => (
            <span key={l.name} className="hm-cliente">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.name} style={{ "--h": `${logoAlto(l)}px` } as React.CSSProperties} />
            </span>
          ))}
        </div>
      </div>

      {/* ── CASOS DE ÉXITO — comunes a los tres portafolios, antes del selector ── */}
      <section className="hm container-base pf-gallery" id="casos-de-exito" aria-labelledby="casos-de-exito-title">
        <div className="hm-section-head">
          <div>
            <span className="hm-eyebrow">Casos de éxito</span>
            <h2 id="casos-de-exito-title">
              El contenido de WIN en TikTok{" "}<br />
              <span className="hm-grad">suma +2.5M vistas al año</span>
            </h2>
          </div>
          <p>Es el contenido que creamos para WIN Internet. Lee este caso y los demás, y después mira las piezas.</p>
        </div>
        <CasosEnlaces />
        <CasosReel />
        <p className="pf-contacto">
          <a className="sv-btn" href="/cotizar">Cotizar →</a>
          <a className="sv-btn sd-btn-wa" href={`${SITE.links.whatsapp}?text=${encodeURIComponent("Hola, vi sus casos y quiero contarles mi proyecto.")}`} data-loc="casos" target="_blank" rel="noopener noreferrer">Hablar por WhatsApp</a>
        </p>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section className="container-base pf-testi">
        <span className="pf-eyebrow">Lo que dicen</span>
        <div className="pf-testi-grid">
          {SITE.proof.testimonials.map((t, i) => (
            <div className="pf-t" key={i}>
              <span className="q">&ldquo;</span>
              <p>{t.text}</p>
              <footer><b>{t.company}</b><span>{t.role}</span></footer>
            </div>
          ))}
        </div>
      </section>

      {/* ── SELECTOR — los tres portafolios ── */}
      <PortafolioSelector active={activo} onSelect={elegir} />

      {activo === "interactivas" && <PortafolioInteractivas />}
      {activo === "web" && <PortafolioWebs />}

      {activo === "audiovisual" && (<div id="pf-panel-audiovisual" role="tabpanel">
      {/* ── MARQUEE DE CATEGORÍAS ── */}
      <div className="pf-marquee" aria-hidden="true">
        <div className="pf-marquee-inner">
          {[0, 1].map((rep) => (
            <span key={rep}>
              {CHAPTERS.map((ch) => (
                <span className="pf-mq-item" key={`${rep}-${ch.id}`}>
                  {ch.title} <i>●</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── GALERÍA — capítulos que pasan solos, todo reproduciéndose ── */}
      <section className="container-base pf-gallery" id="trabajo">
        <ChapterAccordion
          chapters={CHAPTERS}
          onOpen={setOpen}
          paused={anyOpen}
          eyebrow="El trabajo"
          title={<>Un comercial con IA se hace{" "}<br />sin set ni rodaje</>}
        />
      </section>

      {/* ── DISEÑO GRÁFICO IA — doble carrusel a contramano ── */}
      <section className="pf-gallery pf-design-sec">
        {/* Encabezado deliberadamente chico: el diseño gráfico acompaña, no
            compite con el video, que es lo que vende el portafolio. */}
        <div className="container-base">
          <div className="pf-design-head">
            <span className="pf-eyebrow">Diseño gráfico IA</span>
            <p>Piezas gráficas generadas con IA <i>· {DESIGN_IMAGES.length} piezas</i></p>
          </div>
        </div>

        {/* A sangre: la línea cruza toda la pantalla, no la caja del texto. */}
        <DesignMarquee images={DESIGN_IMAGES} onOpen={setOpenImage} />
      </section>

      {/* Lightboxes */}
      {open && <Lightbox piece={open} onClose={() => setOpen(null)} />}
      {openImage && <ImageLightbox piece={openImage} onClose={() => setOpenImage(null)} />}

      {/* ── CÓMO SE COTIZA — la escala de exactitud, justo antes del archivo ── */}
      <EscalaExactitud />

      {/* ── ANTES DE LA IA — carrusel de casos + producción tradicional ── */}
      <section className="pf-archive">
        <div className="container-base">
          <span className="pf-eyebrow pf-eyebrow-cream">Trayectoria del equipo</span>
          <h2>Antes de la IA, el equipo ya producía{" "}<br /><span>con cámara para Wong y Redondos</span></h2>
          <p className="pf-lead">
            También produjo para iO del BCP, desde agencias y productoras. De ahí viene la forma de dirigir que hoy usamos en cada spot con IA.
          </p>

          {/* 2026-12-21: se quitó la tira de láminas de casos con texto
              descriptivo (Wong, Livoltek…): nadie las leía. */}
          <ChapterAccordion
            chapters={TRADITIONAL_CHAPTERS}
            onOpen={setOpen}
            paused={anyOpen}
            iaBadge={false}
            cream
          />


          <div className="pf-inds">
            {SITE.proof.industries.map((ind) => (
              <i key={ind.key}>{ind.label}</i>
            ))}
          </div>
        </div>
      </section>
      </div>)}

      {/* ── CTA ── */}
      <section className="pf-cta">
        <div className="pf-glow-cta" />
        <div className="container-base" style={{ position: "relative", zIndex: 2 }}>
          <h2>Cuéntanos qué quieres lograr{" "}<br />y creamos la solución contigo</h2>
          <p>Puede ser un spot con IA, una página web, una campaña en Google, la cobertura de tu evento o un videojuego para tu stand. Te respondemos en 1 día hábil. Apruebas cada etapa antes de que sigamos con la siguiente.</p>
          <div className="hm-cta-row">
            <a className="pf-btn" href="/cotizar">Cotizar →</a>
            <a className="hm-btn-outline" href={SITE.links.whatsapp} data-loc="cierre" target="_blank" rel="noopener noreferrer">
              Hablemos por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
