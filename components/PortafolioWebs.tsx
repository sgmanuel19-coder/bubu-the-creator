"use client";

/* Portafolio 03 · Webs, catálogos y marketplace.
   Capturas de las webs que pasó Manuel (2026-12-21). Cuando estén
   deployadas, cada tarjeta puede llevar `url` para abrir la web en vivo. */

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE } from "@/lib/constants";

type Web = { id: string; nombre: string; rubro: string; resuelve: string; chips: string[]; url?: string };

const WEBS: Web[] = [
  { id: "el-perno", nombre: "El Perno", rubro: "Ferretería · Los Olivos", resuelve: "Catálogo por cajón con buscador, ficha técnica de cada herramienta y cotización de obra.", chips: ["Buscador", "Ficha técnica", "Cotizar obra"] },
  { id: "kurobako", nombre: "Kurobako", rubro: "Figuras de colección · Lima", resuelve: "Tienda con stock y preventas separadas, envíos a todo el Perú.", chips: ["Stock y preventas", "Buscador", "Envíos"] },
  { id: "punto-limon", nombre: "Punto Limón", rubro: "Cebichería · Surquillo", resuelve: "Carta digital, lo más pedido y zonas de delivery para pedir en minutos.", chips: ["Carta digital", "Delivery", "Pedido online"] },
  { id: "hebra", nombre: "Hebra", rubro: "Ropa hecha en Gamarra", resuelve: "Ficha de prenda con color y talla, y colecciones por tipo.", chips: ["Tallas y colores", "Colecciones", "Carrito"] },
  { id: "miga", nombre: "Miga", rubro: "Pastelería por encargo · Surco", resuelve: "Pedido por porciones y por fecha, con la vitrina completa.", chips: ["Elige la fecha", "Porciones", "Cajas de regalo"] },
  { id: "trompo", nombre: "Trompo", rubro: "Juguetería", resuelve: "Catálogo que se filtra por edad y por marca.", chips: ["Filtro por edad", "Marcas", "Envíos"] },
  { id: "napoli", nombre: "Napoli", rubro: "Joyería de plata", resuelve: "Catálogo editorial por colección para una marca premium.", chips: ["Colecciones", "Estilo premium", "Regalo"] },
];

const INCLUYE = [
  { t: "Identidad propia", d: "Cada web se diseña para su rubro y su cliente. Ninguna parte de una plantilla." },
  { t: "Catálogo que se recorre", d: "Categorías, buscador y filtros pensados en cómo busca tu cliente: por edad, por talla, por obra." },
  { t: "Ficha que vende", d: "Variantes, precio, stock y un botón claro para pedir o agregar al carrito." },
  { t: "Pedido sin fricción", d: "Carrito, WhatsApp o cotización, según cómo vendes hoy." },
  { t: "Primero el celular", d: "Rápida y cómoda en el teléfono, que es donde llega la pauta." },
  { t: "Lista para medir", d: "Analítica y píxeles instalados para saber qué vende y de dónde viene." },
];

function Browser({ w, onOpen, big = false }: { w: Web; onOpen: (w: Web) => void; big?: boolean }) {
  return (
    <button type="button" className={`pw-card${big ? " big" : ""}`} onClick={() => onOpen(w)} aria-label={`Ver la web de ${w.nombre}`}>
      <span className="pw-bar"><i /><i /><i /><em>{w.nombre.toLowerCase().replace(/\s+/g, "")}.pe</em></span>
      <span className="pw-shot">
        <Image src={`/webs/${w.id}.jpg`} alt={`Web de ${w.nombre}, ${w.rubro}`} fill
          sizes={big ? "(max-width:900px) 100vw, 60vw" : "(max-width:900px) 100vw, 33vw"}
          style={{ objectFit: "cover", objectPosition: "top" }} />
      </span>
      <span className="pw-info">
        <b>{w.nombre}</b>
        <small>{w.rubro}</small>
        <p>{w.resuelve}</p>
        <span className="pi-facts">{w.chips.map((c) => <i key={c}>{c}</i>)}</span>
      </span>
    </button>
  );
}

export default function PortafolioWebs() {
  const [open, setOpen] = useState<Web | null>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  const [primera, ...resto] = WEBS;

  return (
    <div className="pi pw" id="pf-panel-web" role="tabpanel">
      <section className="container-base pw-intro">
        <span className="pf-eyebrow">Portafolio 03 · Webs, catálogos y marketplace</span>
        <h2>Webs que <span>venden</span>, no que solo se ven.</h2>
        <p className="pi-lead">
          Tiendas, catálogos y cartas digitales diseñadas para cada rubro: una ferretería no se recorre igual que una
          pastelería. Cada una tiene su propia identidad y lleva al cliente del primer vistazo al pedido.
        </p>
      </section>

      <section className="container-base pw-grid">
        <Browser w={primera} onOpen={setOpen} big />
        {resto.map((w) => <Browser key={w.id} w={w} onOpen={setOpen} />)}
      </section>

      <section className="container-base pi-apps">
        <span className="pf-eyebrow">Qué tiene cada web</span>
        <h3 className="pi-h3">Pensada para vender, desde el diseño.</h3>
        <div className="pi-apps-grid">
          {INCLUYE.map((a, i) => (
            <div className="pi-app" key={a.t}>
              <em>{String(i + 1).padStart(2, "0")}</em>
              <b>{a.t}</b>
              <p>{a.d}</p>
            </div>
          ))}
        </div>
        <div className="pi-close">
          <p>¿Tu catálogo todavía vive en un PDF o en el WhatsApp?</p>
          <a className="pf-btn" href={SITE.links.whatsapp} data-loc="portafolio-webs" target="_blank" rel="noopener noreferrer">
            Hablemos de tu web →
          </a>
        </div>
      </section>

      {open && (
        <div className="pw-modal" role="dialog" aria-modal="true" aria-label={`Web de ${open.nombre}`} onClick={() => setOpen(null)}>
          <div className="pw-modal-in" onClick={(e) => e.stopPropagation()}>
            <span className="pw-bar"><i /><i /><i /><em>{open.nombre} · {open.rubro}</em>
              <button type="button" onClick={() => setOpen(null)} aria-label="Cerrar">✕</button></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/webs/${open.id}.jpg`} alt={`Web de ${open.nombre}`} />
          </div>
        </div>
      )}
    </div>
  );
}
