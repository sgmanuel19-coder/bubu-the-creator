// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
// ============================================================
// CASOS POR ESCRITO — textos cortos de las páginas /casos/[slug].
// El contenido largo (qué necesitaba, qué hicimos, qué se logró) vive en
// SITE.proof.cases (lib/constants.ts). Toda cifra debe salir de ahí.
// ============================================================

// Remate del H1: qué se hizo, con las palabras con las que se busca. El nombre
// del cliente solo («Wellmax») no le dice nada a Google ni a quien no lo conoce.
export const H1_CASO: Record<string, string> = {
  wellmax: "video de producto y contenido con IA",
  "resuelto-ia": "automatización y contenido con IA",
  "win-internet": "contenido para TikTok con +2.5M vistas al año",
  "wong-cencosud": "+300 piezas de contenido para supermercados",
  redondos: "campaña navideña con +2.5M vistas",
  livoltek: "video con IA para energía solar",
  "andet-solar": "página web con catálogo, calculadora y SEO",
  "manana-me-caso": "redes sociales para una película",
};

// Resumen de la cabecera del caso.
export const RESUMEN_CASO: Record<string, string> = {
  wellmax: "Una marca de iluminación LED que publica video de producto e historias de marca hechos con IA, sin organizar rodajes.",
  "resuelto-ia": "Las automatizaciones, el bot de WhatsApp y las piezas con IA que probamos primero en nuestra propia marca.",
  "win-internet": "Más de tres años ordenando lo que WIN dice en redes, para explicar bien un servicio que casi todos cuentan igual.",
  "wong-cencosud": "Año y medio de contenido para lanzamientos de productos y campañas de temporada de Wong.",
  redondos: "Una campaña navideña con el medallista olímpico Stefano Peschiera y un calendario de adviento sorteado en redes.",
  livoltek: "Un video principal, la cobertura de ExpoSolar 2025 y piezas con IA para explicar energía solar a quien decide la compra.",
  "andet-solar": "La web de una marca nueva de equipos solares: el cliente encuentra su equipo, calcula cuál necesita y pide su cotización.",
  "manana-me-caso": "La cobertura del rodaje de una película, para despertar interés en redes antes del estreno.",
};

// Título del tercer bloque. Solo dice «Qué se logró» si hay una cifra que lo pruebe.
export const TITULO_RESULTADO: Record<string, string> = {
  wellmax: "Qué recibió Wellmax",
  livoltek: "Qué recibió Livoltek",
  "resuelto-ia": "Qué usamos hoy",
};

// Con qué servicio se contrata algo parecido, y por qué.
export const SERVICIOS_CASO: Record<string, { id: string; que: string }[]> = {
  wellmax: [{ id: "spot-publicitario-ia", que: "incluye el contenido mensual con IA, que es lo que hicimos para Wellmax." }],
  "resuelto-ia": [{ id: "capacitacion-ia", que: "enseñamos a tu equipo a trabajar así, con tu propia marca." }],
  "win-internet": [{ id: "spot-publicitario-ia", que: "incluye el contenido mensual y los comerciales con IA." }],
  "wong-cencosud": [{ id: "spot-publicitario-ia", que: "hoy hacemos el contenido de campaña con IA, sin set ni rodaje." }],
  redondos: [{ id: "spot-publicitario-ia", que: "hoy hacemos la pieza central y el contenido de campaña con IA, sin set ni rodaje." }],
  livoltek: [
    { id: "spot-publicitario-ia", que: "el video con IA que explica el producto." },
    { id: "eventos-corporativos", que: "la cobertura de la feria." },
  ],
  "andet-solar": [
    { id: "diseno-paginas-web", que: "la web completa, con textos, diseño y medición de contactos." },
    { id: "posicionamiento-seo", que: "las páginas y guías que responden a lo que busca tu cliente." },
  ],
  "manana-me-caso": [{ id: "eventos-corporativos", que: "cobertura en foto y video, con piezas editadas para redes." }],
};

// Lista de enlaces que se muestra en la portada y en /casos.
export const CASOS_ESCRITOS: { slug: string; cliente: string; que: string; anterior?: boolean }[] = [
  { slug: "win-internet", cliente: "WIN Internet", que: "Contenido para TikTok con +2.5M vistas al año" },
  { slug: "livoltek", cliente: "Livoltek", que: "Video con IA para energía solar y cobertura de ExpoSolar" },
  { slug: "andet-solar", cliente: "ANDET Solar", que: "Página web con catálogo, calculadora solar y SEO" },
  { slug: "wellmax", cliente: "Wellmax", que: "Video de producto con IA para iluminación LED" },
  { slug: "resuelto-ia", cliente: "Resuelto (caso propio)", que: "Automatización y contenido con IA en nuestra marca" },
  { slug: "wong-cencosud", cliente: "Wong", que: "+300 piezas de contenido en año y medio", anterior: true },
  { slug: "redondos", cliente: "Redondos", que: "Campaña navideña con +2.5M vistas", anterior: true },
  { slug: "manana-me-caso", cliente: "Mañana Me Caso", que: "Redes sociales para el rodaje de una película", anterior: true },
];
