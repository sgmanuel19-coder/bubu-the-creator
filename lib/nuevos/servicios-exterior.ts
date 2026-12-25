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
    return { ...q, r: "Los produce cuando no hay dirección. Por eso no producimos ninguna escena sin tu aprobación del guion y las imágenes clave, y cada escena se corrige hasta que calza con las demás." };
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
      { paso: "Acabado", texto: "Edición, color, sonido y exportación por formato. Recibes juntas todas las versiones de tu spot." },
    ],
  },
};

export function servicioExterior(s: Servicio): Servicio {
  return { ...s, ...CAMBIOS_SERVICIO[s.id] };
}

const CAMBIOS: Record<string, Cambios> = {
  "spot-publicitario-ia": {
    h1: "Productora audiovisual con IA",
    h1Acento: "para spots y videos publicitarios, sin set ni rodaje",
    tituloSeo: "Spot publicitario con inteligencia artificial para empresas",
    descripcionSeo:
      "Comerciales con IA para tu marca, sin set ni rodaje. El guion se aprueba antes de producir y la fecha de entrega va por escrito en la propuesta, con formatos para TV y redes.",
    bajada:
      "Hacemos comerciales con IA para tu marca, sin set ni rodaje. El guion y las imágenes de cada escena se aprueban antes de producir, y la fecha de entrega va por escrito en la propuesta, con formatos para TV y redes.",
    pregunta: "¿Y si un spot publicitario no gusta cuando ya está grabado?",
    sin: [
      { miedo: "Pagar un rodaje completo", porque: "Los actores, la locación y el equipo se pagan aunque el spot dure 15 segundos.", como: "Cada escena se crea con IA y la dirige nuestro equipo." },
      { miedo: "Recibir un video con IA que se ve genérico", porque: "Pasa cuando se juntan clips sueltos sin un guion detrás.", como: "Primero se aprueban el guion y las imágenes de cada escena. Recién ahí producimos." },
      { miedo: "Un spot sin contenido que lo acompañe", porque: "El presupuesto se va en un solo video y el resto del mes no hay nada.", como: "Si se contrata, las publicaciones del mes salen con el mismo estilo del spot." },
    ],
    // Sin decir desde dónde trabajamos y sin conjugar en tú (Argentina).
    tambien: {
      titulo: "Video corporativo, institucional y publicitario con IA",
      texto:
        "Hacemos publicidad con IA para empresas, como el video publicitario con IA de una campaña, el video corporativo que presenta a la empresa y el video institucional que explica qué hace. También se puede mostrar lo que una cámara no alcanza, como el interior de un equipo o la escala de una obra.",
    },
    titulos: {
      video: { h2: "Cómo hacemos un spot publicitario con IA" },
      oferta: { h2: "Producción de spots publicitarios, de la idea al video final", texto: "Escribimos el guion, creamos las escenas, ponemos el sonido y entregamos el video en cada formato." },
      prueba: { h2: "El comercial con IA de WIN para el Mundial y otros videos publicitarios", texto: "Qué necesitaba cada marca y cómo quedó." },
      decision: { h2: "Empieza con un spot o súmale el contenido del mes", texto: "Tres puntos de partida que se ajustan a cada proyecto." },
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
        { src: "/videos/comercial-13.mp4", poster: "/images/portfolio/posters/comercial-13.jpg", etiqueta: "Espacio, pieza propia" },
        { src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", etiqueta: "Botas, pieza propia" },
        { src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", etiqueta: "Acceso Smart Perú" },
      ],
    },
  },
};

CAMBIOS["diseno-paginas-web"] = {
  h1: "Diseño de páginas web para empresas",
  h1Acento: "que quieren atraer clientes y vender más",
  tituloSeo: "Diseño de páginas web para empresas",
  descripcionSeo: "Páginas web para empresas, con estrategia, textos, diseño, programación, SEO y medición.",
  bajada:
    "Creamos páginas web para que los clientes encuentren a la empresa, entiendan lo que ofrece y pidan una cotización. Somos una agencia de marketing y publicidad con IA y nos encargamos de todo el diseño web, desde la estrategia y los textos hasta la programación, el SEO y la medición.",
  titulos: {
    video: { h2: "¿Por qué hay webs bonitas que nadie encuentra? La respuesta está en «La puerta pintada»" },
    oferta: { h2: "Una página web que se convierte en una herramienta más para el equipo de ventas", texto: "Muestra lo que vende la empresa, ayuda a elegir y recibe el pedido a cualquier hora." },
    prueba: { h2: "Páginas web que hicimos para distintos rubros", texto: "Un caso completo y otros diseños, cada uno pensado para cómo compra su cliente." },
    decision: { h2: "Empezar con una sola página o con la web completa", texto: "Tres puntos de partida que se ajustan a cada proyecto." },
  },
  tambien: {
    titulo: "Diseño web con un solo equipo",
    texto: "Un mismo equipo escribe, diseña y programa la página. No hace falta llevar mensajes de un proveedor a otro.",
  },
  pregunta: "¿Cómo lograr que una página web traiga clientes?",
  cierre: "Una buena página web trabaja junto al equipo de ventas. Conversemos sobre la siguiente.",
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
