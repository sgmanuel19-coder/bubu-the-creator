// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
// Páginas de servicio para la pauta fuera del Perú (/lp/[slug]).
//
// Misma oferta que /servicios/[slug], sin «Lima» ni «Perú» en títulos y sin
// botón para llamar al número de Lima. Precios en USD (ya lo están). Se usan
// como destino de los anuncios de Santiago, Buenos Aires, Ciudad de México y
// Bogotá (doc 67, ítems 6 y 8). Van con noindex, como /masterclass y /empezar:
// el contenido repite el de /servicios y no deben competir con él en Google.
import { DETALLE, type DetalleServicio } from "@/lib/nuevos/servicios-detalle";
import type { Servicio } from "@/lib/nuevos/servicios";

type Cambios = Partial<DetalleServicio>;

// Las mismas preguntas de la página de Lima; solo cambian las dos que conjugan en tú.
const FAQ_SPOT = DETALLE["spot-publicitario-ia"].faq.map((q) => {
  if (q.p.includes("televisión"))
    return { ...q, r: "Depende de los requisitos técnicos y de contenido de cada canal. Nosotros lo entregamos también en formato para TV. Conviene pedirle al canal sus requisitos antes de producir." };
  if (q.p.includes("genéricos"))
    return { ...q, r: "Los produce cuando no hay dirección. Por eso nada se genera sin un guion y unas imágenes clave aprobados, y cada escena se corrige hasta que calza con las demás." };
  return q;
});

/** Cambios sobre la ficha base del servicio (lib/servicios.ts). */
const CAMBIOS_SERVICIO: Record<string, Partial<Servicio>> = {
  "spot-publicitario-ia": {
    problema: "En un rodaje, los actores, la locación y el equipo se pagan antes de ver una toma. Si algo no funciona, corregirlo puede significar volver a grabar. Y muchas veces ya no queda presupuesto para las publicaciones del resto del mes.",
    desc: "Mostramos el guion y las imágenes clave de cada escena antes de producir. Si algo no convence, se cambia ahí. Con la aprobación, creamos el video completo, con el mismo personaje de principio a fin. Y si hacen falta publicaciones para todo el mes, salen con el estilo del spot, para que se reconozca la marca.",
    resultado: [
      "Un comercial sin actores ni locación, con fecha de entrega por escrito",
      "Escenas que una cámara no puede filmar: el interior de un equipo, un proceso interno o la escala de una obra",
      "Un video que el equipo de ventas también puede mostrar en sus reuniones",
      "Si se contrata, las publicaciones del mes con el mismo estilo",
    ],
    proceso: [
      { paso: "Dirección", texto: "Concepto, guion y estilo visual. Nada se produce sin el guion y las imágenes clave aprobados." },
      { paso: "Producción", texto: "Creamos cada escena con IA y la corregimos hasta que calza con las demás." },
      { paso: "Acabado", texto: "Edición, color, sonido y exportación por formato. Se entrega el paquete completo, no piezas sueltas." },
    ],
  },
};

export function servicioExterior(s: Servicio): Servicio {
  return { ...s, ...CAMBIOS_SERVICIO[s.id] };
}

const CAMBIOS: Record<string, Cambios> = {
  "spot-publicitario-ia": {
    h1: "Productora audiovisual:",
    h1Acento: "spots publicitarios y videos con inteligencia artificial",
    tituloSeo: "Spot publicitario con inteligencia artificial para empresas",
    descripcionSeo:
      "Comerciales con IA para tu marca, sin set ni rodaje. El guion se aprueba antes de producir y la fecha de entrega va por escrito en la propuesta, con formatos para TV y redes.",
    bajada:
      "Hacemos comerciales con IA para tu marca, sin set ni rodaje. El guion y las imágenes de cada escena se aprueban antes de producir, y la fecha de entrega va por escrito en la propuesta, con formatos para TV y redes.",
    pregunta: "¿Y si un spot publicitario no gusta cuando ya está grabado?",
    sin: [
      { miedo: "Pagar un rodaje completo", porque: "Los actores, la locación y el equipo se pagan antes de ver una sola toma.", como: "Cada escena se crea con IA y la dirige nuestro equipo." },
      { miedo: "Recibir un video con IA que se ve genérico", porque: "Pasa cuando se juntan clips sueltos sin un guion detrás.", como: "Primero se aprueban el guion y las imágenes de cada escena. Recién ahí producimos." },
      { miedo: "Un spot sin contenido que lo acompañe", porque: "El presupuesto se va en un solo video y el resto del mes no hay nada.", como: "Si se contrata, las publicaciones del mes salen con el mismo estilo del spot." },
    ],
    // Sin decir desde dónde trabajamos y sin conjugar en tú (Argentina).
    tambien: {
      titulo: "Video corporativo, institucional y publicitario con IA",
      texto:
        "Hacemos publicidad con IA para empresas: el video publicitario con IA de una campaña, el video corporativo que presenta a la empresa y el video institucional que explica qué hace. También se puede mostrar lo que una cámara no alcanza, como el interior de un equipo o la escala de una obra.",
    },
    titulos: {
      video: { h2: "Cómo hacemos un spot publicitario con IA" },
      oferta: { h2: "Producción de spots publicitarios, de la idea al video final", texto: "Escribimos el guion, creamos las escenas, ponemos el sonido y entregamos el video en cada formato." },
      prueba: { h2: "Spots y videos publicitarios: casos y piezas", texto: "Trabajos para WIN, Livoltek y Wellmax, y más piezas." },
      decision: { h2: "Solo el spot, spot con contenido del mes o a medida", texto: "Tres puntos de partida que se ajustan a cada proyecto." },
    },
    cierre: "¿Cómo destacar cuando la competencia vende lo mismo?",
    oferta: "Un spot aprobado antes de producirlo",
    promesa:
      "Un comercial con tu producto y tu historia, con la fecha de entrega por escrito desde la propuesta. Si hacen falta publicaciones para el mes, salen con el mismo estilo.",
    velocidad: {
      primera: { cuando: "Primero", que: "El guion, las imágenes clave y el estilo visual, listos para aprobar." },
      final: { cuando: "En la fecha de la propuesta", que: "El spot terminado y exportado para cada canal." },
    },
    prometemos: [
      "El guion y las imágenes clave se aprueban antes de producir",
      "El mismo personaje en todas las escenas",
      "El spot en los formatos que pide cada canal",
      "Siempre informamos qué partes se hicieron con IA",
    ],
    faq: FAQ_SPOT,
    // Sin piezas con logos de marcas que no son clientes.
    mockup: {
      tipo: "reel",
      piezas: [
        { src: "/videos/comercial-12.mp4", poster: "/images/portfolio/posters/comercial-12.jpg", etiqueta: "WIN Internet" },
        { src: "/videos/comercial-13.mp4", poster: "/images/portfolio/posters/comercial-13.jpg", etiqueta: "Proyecto propio" },
        { src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", etiqueta: "Proyecto propio" },
        { src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", etiqueta: "Acceso Smart Perú" },
      ],
    },
  },
};

export const SLUGS_EXTERIOR = Object.keys(CAMBIOS);

export function detalleExterior(slug: string): DetalleServicio | undefined {
  const base = DETALLE[slug];
  const cambios = CAMBIOS[slug];
  if (!base || !cambios) return undefined;
  return { ...base, ...cambios };
}

/** Países de la pauta exterior (más el Perú, de donde sale el servicio). */
export const PAISES_EXTERIOR = ["Perú", "Chile", "Argentina", "México", "Colombia"];
