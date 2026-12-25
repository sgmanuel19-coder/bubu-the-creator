// ============================================================
// COTIZACIÓN — servicios, tramos y mensajes de WhatsApp
//
// Fuente única para el formulario /cotizar, la página de gracias y la
// medición de los botones de WhatsApp (components/WhatsAppMeasurement).
// Brief de Roberth del 2-nov-2026: separar cotización de consulta y medir
// cotizaciones reales para pasar las campañas a «Maximizar conversiones».
//
// Nada de esto lleva datos personales: los mensajes y parámetros solo
// dicen servicio, ubicación del botón y origen de la visita.
// ============================================================

import { SERVICIOS } from "@/lib/servicios";

export type ServicioKey =
  | "google_ads"
  | "seo"
  | "paginas_web"
  | "ecommerce"
  | "spot_ia"
  | "eventos"
  | "videojuegos"
  | "capacitacion_ia";

type ServicioCotizable = {
  key: ServicioKey; // valor del parámetro `servicio` en GA4
  slug: string; // ?servicio= de /cotizar
  pagina: string; // id de /servicios/[id]
};

const BASE: ServicioCotizable[] = [
  { key: "spot_ia", slug: "spot-ia", pagina: "spot-publicitario-ia" },
  { key: "paginas_web", slug: "paginas-web", pagina: "diseno-paginas-web" },
  { key: "eventos", slug: "eventos", pagina: "eventos-corporativos" },
  { key: "ecommerce", slug: "ecommerce", pagina: "tienda-virtual" },
  { key: "videojuegos", slug: "videojuegos", pagina: "videojuegos-a-medida" },
  { key: "google_ads", slug: "google-ads", pagina: "google-ads" },
  { key: "seo", slug: "seo", pagina: "posicionamiento-seo" },
  { key: "capacitacion_ia", slug: "capacitacion-ia", pagina: "capacitacion-ia" },
];

export const SERVICIOS_COTIZAR = BASE.map((s) => ({
  ...s,
  label: SERVICIOS.find((x) => x.id === s.pagina)?.title ?? s.slug,
}));

export type ServicioCotizar = (typeof SERVICIOS_COTIZAR)[number];

/** Acepta el slug corto (spot-ia), la key (spot_ia) o el id de la página. */
export function servicioPor(valor: string | null | undefined): ServicioCotizar | undefined {
  if (!valor) return undefined;
  const v = valor.trim().toLowerCase();
  return SERVICIOS_COTIZAR.find((s) => s.slug === v || s.key === v || s.pagina === v);
}

export const cotizarHref = (pagina: string) => {
  const s = servicioPor(pagina);
  return s ? `/cotizar?servicio=${s.slug}` : "/cotizar";
};

// ── Presupuesto aproximado ───────────────────────────────────
// Barra en dólares: arranca en USD 1,500 y llega a «Más de USD 100,000»
// (decisión de Manuel, 3-nov-2026). Los pasos crecen con el monto para que
// la barra se pueda usar en el celular. «Aún no lo sé» = lead tibio.
// Diseño web y Google Ads arrancan en su precio publicado (USD 350 y
// USD 500); el resto sigue en USD 1,500.
const PASOS_USD = [
  350, 500, 750, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 7500, 10000, 12500, 15000, 20000,
  25000, 30000, 40000, 50000, 60000, 75000, 100000,
];

export type Presupuesto = { id: string; label: string };

export const PRESUPUESTOS: Presupuesto[] = [
  ...PASOS_USD.map((n) => ({ id: String(n), label: `USD ${n.toLocaleString("en-US")}` })),
  { id: "100000+", label: "Más de USD 100,000" },
];

const MINIMO_USD: Partial<Record<ServicioKey, number>> = { paginas_web: 350, google_ads: 500 };
const MINIMO_GENERAL = 1500;

/** Pasos de la barra para un servicio, desde su precio mínimo. */
export function presupuestosPara(key: ServicioKey | undefined): Presupuesto[] {
  // Sin servicio elegido, la barra empieza en el precio publicado más bajo.
  const minimo = key ? MINIMO_USD[key] ?? MINIMO_GENERAL : PASOS_USD[0];
  return PRESUPUESTOS.filter((p) => parseInt(p.id, 10) >= minimo);
}

export const NO_SE: Presupuesto = { id: "no_se", label: "Aún no lo sé" };

export const presupuestoPor = (id: string | null | undefined): Presupuesto | undefined =>
  id === NO_SE.id ? NO_SE : PRESUPUESTOS.find((p) => p.id === id);

export const PLAZOS = [
  { id: "este_mes", label: "Este mes" },
  { id: "1_3_meses", label: "En 1 a 3 meses" },
  { id: "averiguando", label: "Solo estoy averiguando" },
] as const;

// ── Teléfono ─────────────────────────────────────────────────
// Perú por defecto (móvil de 9 dígitos que empieza en 9). Cada país valida
// su formato de celular; «Otro país» pide el número con su código.
export const PAISES = [
  { id: "pe", cod: "51", label: "Perú", re: /^9\d{8}$/, ejemplo: "987 654 321" },
  { id: "co", cod: "57", label: "Colombia", re: /^3\d{9}$/, ejemplo: "301 234 5678" },
  { id: "cl", cod: "56", label: "Chile", re: /^9\d{8}$/, ejemplo: "9 1234 5678" },
  { id: "mx", cod: "52", label: "México", re: /^\d{10}$/, ejemplo: "55 1234 5678" },
  { id: "ec", cod: "593", label: "Ecuador", re: /^9\d{8}$/, ejemplo: "99 123 4567" },
  { id: "ar", cod: "54", label: "Argentina", re: /^9?\d{10}$/, ejemplo: "11 2345 6789" },
  { id: "bo", cod: "591", label: "Bolivia", re: /^[67]\d{7}$/, ejemplo: "7123 4567" },
  { id: "ve", cod: "58", label: "Venezuela", re: /^4\d{9}$/, ejemplo: "412 123 4567" },
  { id: "pa", cod: "507", label: "Panamá", re: /^6\d{7}$/, ejemplo: "6123 4567" },
  { id: "cr", cod: "506", label: "Costa Rica", re: /^[5-8]\d{7}$/, ejemplo: "8123 4567" },
  { id: "gt", cod: "502", label: "Guatemala", re: /^\d{8}$/, ejemplo: "5123 4567" },
  { id: "do", cod: "1", label: "Rep. Dominicana", re: /^8[024]9\d{7}$/, ejemplo: "809 123 4567" },
  { id: "uy", cod: "598", label: "Uruguay", re: /^9\d{7}$/, ejemplo: "94 123 456" },
  { id: "py", cod: "595", label: "Paraguay", re: /^9\d{8}$/, ejemplo: "981 123 456" },
  { id: "us", cod: "1", label: "EE. UU.", re: /^\d{10}$/, ejemplo: "305 123 4567" },
  { id: "es", cod: "34", label: "España", re: /^[67]\d{8}$/, ejemplo: "612 345 678" },
  { id: "otro", cod: "", label: "Otro país", re: /^\d{8,15}$/, ejemplo: "Código de país + número" },
] as const;

/** Número en formato internacional (+51987654321) o null si no es válido. */
export function telefonoValido(pais: string, numero: string): string | null {
  const p = PAISES.find((x) => x.id === pais);
  if (!p) return null;
  let digitos = numero.replace(/\D/g, "");
  // Si la persona escribió el código de país, se quita.
  if (p.cod && digitos.startsWith(p.cod) && p.re.test(digitos.slice(p.cod.length))) {
    digitos = digitos.slice(p.cod.length);
  }
  if (!p.re.test(digitos)) return null;
  return `+${p.cod}${digitos}`;
}

// ── WhatsApp: tipo de botón, servicio y mensaje ──────────────
export type TipoWhatsApp = "cotizar" | "consulta";

// Páginas que no son de servicio pero tienen su propio embudo.
const OTRAS: { prefijo: string; key: string }[] = [
  { prefijo: "/masterclass", key: "academy" },
  { prefijo: "/empezar", key: "academy" },
  { prefijo: "/energia", key: "venta_visual" },
  { prefijo: "/casos-de-exito-energia-solar", key: "venta_visual" },
  { prefijo: "/produccion-ia", key: "produccion_ia" },
];

/** Servicio de un botón: su data-service o, si no, la página donde está. */
export function servicioDeBoton(dataService: string | undefined, pathname: string) {
  const s = servicioPor(dataService) ?? servicioPor(pathname.match(/^\/(?:servicios|lp)\/([^/]+)/)?.[1]);
  if (s) return { key: s.key as string, label: s.label };
  const o = OTRAS.find((x) => pathname.startsWith(x.prefijo));
  if (o) return { key: o.key, label: "" };
  return { key: "general", label: "" };
}

/** data-loc de cada botón → hero, cuerpo, cierre, flotante o menu. */
export function ubicacionBoton(dataLoc: string | undefined): string {
  if (!dataLoc) return "cuerpo";
  if (dataLoc === "hero" || dataLoc === "cierre" || dataLoc === "flotante") return dataLoc;
  if (dataLoc.startsWith("header")) return "menu";
  return "cuerpo";
}

// ── Origen de la visita (utm_campaign / gclid) ───────────────
// Se guarda en sessionStorage al llegar, porque la persona navega antes
// de escribir. Se guarda la letra de origen, la campaña y el ID del clic
// de Google (gclid, gbraid o wbraid): con ese ID el pedido se puede subir
// a Google Ads como conversión offline aunque la persona no acepte cookies
// (10-nov-2026: GA4 veía 14 de ~85 clics pagados). El ID es un código
// técnico del anuncio, no un dato personal.
const ORIGEN_KEY = "rs-origen";
type Origen = {
  letra: string;
  source: string;
  campaign: string;
  gclid: boolean;
  /** Valor del ID de clic de Google, si lo hubo. */
  clickId?: string;
  /** gclid | gbraid | wbraid */
  clickTipo?: string;
  term?: string;
  /** Página donde aterrizó desde el anuncio. */
  landing?: string;
};

export function registrarOrigen(search: string, pathname = "") {
  const p = new URLSearchParams(search);
  const clickTipo = (["gclid", "gbraid", "wbraid"] as const).find((k) => p.get(k));
  const clickId = clickTipo ? (p.get(clickTipo) || "").slice(0, 200) : "";
  const gclid = !!clickId;
  const campaign = (p.get("utm_campaign") || "").slice(0, 80);
  if (!gclid && !campaign) return;
  const source = (p.get("utm_source") || "").toLowerCase().slice(0, 40);
  const letra =
    gclid || /google|adwords/.test(source) ? "G"
    : /facebook|instagram|meta|^fb|^ig/.test(source) ? "M"
    : /tiktok/.test(source) ? "T"
    : "C";
  const origen: Origen = {
    letra,
    source,
    campaign,
    gclid,
    clickId: clickId || undefined,
    clickTipo: clickTipo || undefined,
    term: (p.get("utm_term") || "").slice(0, 80) || undefined,
    landing: pathname.slice(0, 200) || undefined,
  };
  try {
    sessionStorage.setItem(ORIGEN_KEY, JSON.stringify(origen));
    // Copia de 90 días: si vuelve otro día por su cuenta y cotiza, el clic
    // del anuncio sigue siendo el origen (ventana de conversión de Ads).
    localStorage.setItem(ORIGEN_KEY, JSON.stringify({ ...origen, ts: Date.now() }));
  } catch {}
}

const NOVENTA_DIAS = 90 * 24 * 60 * 60 * 1000;

export function leerOrigen(): Origen | null {
  try {
    const raw = sessionStorage.getItem(ORIGEN_KEY);
    if (raw) return JSON.parse(raw) as Origen;
    const guardado = localStorage.getItem(ORIGEN_KEY);
    if (!guardado) return null;
    const o = JSON.parse(guardado) as Origen & { ts?: number };
    if (!o.ts || Date.now() - o.ts > NOVENTA_DIAS) return null;
    return o;
  } catch {
    return null;
  }
}

/** Servicio dicho en una frase: «quiero cotizar un spot publicitario con IA». */
const FRASES: Record<ServicioKey, string> = {
  spot_ia: "un spot publicitario con IA",
  paginas_web: "una página web",
  eventos: "un evento o feria",
  ecommerce: "una tienda virtual",
  videojuegos: "un videojuego a medida",
  google_ads: "una campaña de Google Ads",
  seo: "posicionamiento SEO",
  capacitacion_ia: "una capacitación en IA",
};

export const fraseServicio = (pagina: string | undefined, respaldo = ""): string => {
  const s = servicioPor(pagina);
  return s ? FRASES[s.key] : respaldo;
};

const PAIS_CAMPANA: Record<string, string> = { pe: "Perú", ar: "Argentina", cl: "Chile", mx: "México", co: "Colombia" };
const RED: Record<string, string> = { G: "Google", M: "redes sociales", T: "TikTok" };

/**
 * Agrega al mensaje, en lenguaje natural, de qué anuncio vino la persona:
 * «Vi su anuncio en Google Argentina.» El país sale del utm_campaign
 * (spot-ia-ar-2027). Sin campaña, el mensaje no cambia.
 * Sin emojis: wa.me convierte las banderas en «�» (probado el 22-dic-2026).
 */
export function conOrigen(base: string): string {
  const o = leerOrigen();
  if (!o || !RED[o.letra]) return base;
  const pais = o.campaign.toLowerCase().match(/(?:^|-)(pe|ar|cl|mx|co)(?:-|$)/)?.[1];
  // «Vi su página web… Vi su anuncio» suena repetido: ahí cambia el verbo.
  const verbo = /\bvi\b/i.test(base) ? "Llegué por" : "Vi";
  const frase = `${verbo} su anuncio en ${RED[o.letra]}${pais ? `${o.letra === "M" ? " de" : ""} ${PAIS_CAMPANA[pais]}` : ""}.`;
  return `${base}${base.includes("\n") ? "\n" : " "}${frase}`;
}

export function mensajePorDefecto(tipo: TipoWhatsApp, servicio: string): string {
  if (tipo === "cotizar") return servicio ? `Hola, quiero cotizar ${servicio}.` : "Hola, quiero cotizar un proyecto.";
  return servicio ? `Hola, tengo una consulta sobre ${servicio}.` : "Hola, tengo una consulta.";
}
