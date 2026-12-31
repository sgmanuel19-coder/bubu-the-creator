// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
// ============================================================
// CASOS POR ESCRITO — textos cortos de las páginas /casos/[slug].
// El contenido largo (qué necesitaba, qué hicimos, qué se logró) vive en
// SITE.proof.cases (lib/constants.ts). Toda cifra debe salir de ahí.
// ============================================================

// H1: qué se hizo, con las palabras con las que se busca. El nombre
// del cliente solo («Wellmax») no le dice nada a Google ni a quien no lo conoce.
export const H1_CASO: Record<string, string> = {
  wellmax: "Videos de producto y contenido con IA",
  "resuelto-ia": "Automatización y contenido con IA",
  "win-internet": "Contenido para TikTok con +2.5M vistas al año",
  "wong-cencosud": "+300 piezas de contenido para lanzamientos y campañas",
  redondos: "Campaña navideña con +2.5M vistas",
  "hexing-group": "Marketing, publicidad y videos con IA",
  livoltek: "Video con IA, cobertura de feria y videojuego",
  "andet-solar": "Página web con catálogo, calculadora y SEO",
  "manana-me-caso": "Cobertura de rodaje y contenido para redes",
};

// Para quién se hizo. Primero va lo que hicimos y después la empresa (Roberth, 25-dic-2026).
export const PARA_CASO: Record<string, string> = {
  "resuelto-ia": "para nuestra propia marca",
  "manana-me-caso": "para la película Mañana Me Caso",
};

// Resumen de la cabecera del caso.
export const RESUMEN_CASO: Record<string, string> = {
  wellmax: "Somos una agencia de marketing y publicidad con IA. Para Wellmax hacemos videos de producto e historias de marca sin organizar rodajes. La IA genera las imágenes y los videos, y nuestro equipo escribe el guion, selecciona y corrige. Sirve para empresas con un catálogo amplio que quieren mostrarlo todo el mes.",
  "resuelto-ia": "Las automatizaciones, el bot de WhatsApp y las piezas con IA que probamos primero en nuestra propia marca.",
  "win-internet": "Somos una agencia de marketing y publicidad con IA. Desde hace más de tres años creamos contenido para el TikTok de WIN Internet, para que la gente entienda su servicio. Lo mismo podemos hacer por tu empresa si vendes un servicio difícil de explicar o de diferenciar.",
  "wong-cencosud": "Año y medio de contenido para lanzamientos de productos y campañas de temporada de Wong.",
  redondos: "Una campaña navideña con el medallista olímpico Stefano Peschiera y un calendario de adviento sorteado en redes.",
  "hexing-group": "Somos una agencia de marketing y publicidad con IA. Un solo equipo se encargó del SEO, los videos con IA, las coberturas, un videojuego y una demostración para Hexing, Livoltek y Z-Link. Entre mayo y agosto de 2025, los contactos comerciales que llegaron desde buscadores a la web de Livoltek en el Perú pasaron de 3 a 18 al mes.",
  livoltek: "Creamos un video con IA que explica por dentro un sistema de energía solar, algo que una cámara no puede filmar. También cubrimos la participación de Livoltek en ExpoSolar 2025 y 2026, y para esta última creamos el videojuego de su stand. Somos una agencia de marketing y publicidad con IA, y un mismo equipo hizo la idea, el video, la cobertura y el videojuego, para que un producto técnico se entienda en una feria, en una reunión o en redes.",
  "andet-solar": "La web de una marca nueva de equipos solares, donde el cliente encuentra su equipo, calcula cuál necesita y pide su cotización.",
  "manana-me-caso": "La cobertura del rodaje de una película, para despertar interés en redes antes del estreno.",
};

// Título del tercer bloque. Solo dice «Qué se logró» si hay una cifra que lo pruebe.
export const TITULO_RESULTADO: Record<string, string> = {
  wellmax: "Qué recibió Wellmax",
  "hexing-group": "Qué recibió el grupo",
  livoltek: "Qué recibió Livoltek",
  "resuelto-ia": "Qué usamos hoy",
};

// Subtítulos propios: dicen qué pasó, no «problema, solución, resultado».
export const SUBTITULOS: Record<string, [string, string, string]> = {
  "hexing-group": ["Un producto técnico tiene que entenderse en pocos minutos", "Un solo equipo trabajó para tres marcas de energía y agua", "Más contactos desde buscadores y cuatro ferias"],
  livoltek: ["Explicar tecnología solar de forma sencilla", "Un video con IA muestra lo que la cámara no puede filmar", "Material para seguir vendiendo después de la feria"],
  "win-internet": ["Muchas marcas de internet hablan de velocidad", "Una serie que enseña sobre internet", "+2.5M vistas al año en TikTok"],
  wellmax: ["Un catálogo amplio para mostrar todo el mes", "Videos de producto con IA, corregidos por personas", "Contenido todo el mes, sin rodajes"],
  redondos: ["En Navidad todos publican a la vez", "Un medallista olímpico y un calendario de adviento", "+2.5M vistas en la campaña"],
  "wong-cencosud": ["Lanzamientos y campañas al mismo tiempo", "Año y medio de contenido para redes y anuncios", "+300 piezas de contenido"],
};

// Con qué servicio se contrata algo parecido, y por qué.
export const SERVICIOS_CASO: Record<string, { id: string; que: string }[]> = {
  wellmax: [{ id: "spot-publicitario-ia", que: "incluye el contenido mensual con IA, que es lo que hacemos para Wellmax." }],
  "resuelto-ia": [{ id: "capacitacion-ia", que: "enseñamos a tu equipo a trabajar así, con tu propia marca." }],
  "win-internet": [{ id: "spot-publicitario-ia", que: "incluye el contenido mensual y los comerciales con IA." }],
  "wong-cencosud": [{ id: "spot-publicitario-ia", que: "hoy hacemos el contenido de campaña con IA, sin set ni rodaje." }],
  redondos: [{ id: "spot-publicitario-ia", que: "hoy hacemos la pieza central y el contenido de campaña con IA, sin set ni rodaje." }],
  "hexing-group": [
    { id: "eventos-corporativos", que: "el plan, la filmación y las experiencias para tu feria." },
    { id: "spot-publicitario-ia", que: "los videos con IA que explican tu producto." },
    { id: "videojuegos-a-medida", que: "el videojuego para que tu stand atraiga y explique." },
    { id: "posicionamiento-seo", que: "que tus clientes te encuentren en Google." },
  ],
  livoltek: [
    { id: "spot-publicitario-ia", que: "el video con IA que explica el producto." },
    { id: "eventos-corporativos", que: "la cobertura de la feria." },
    { id: "videojuegos-a-medida", que: "el videojuego para que tu stand atraiga y explique." },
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
  { slug: "hexing-group", cliente: "Hexing Group", que: "SEO, videos con IA, videojuego y cuatro ferias para Hexing, Livoltek y Z-Link" },
  { slug: "wellmax", cliente: "Wellmax", que: "Video de producto con IA para iluminación LED" },
  { slug: "livoltek", cliente: "Livoltek", que: "Video con IA, cobertura de ExpoSolar y el videojuego de su stand" },
  { slug: "andet-solar", cliente: "ANDET Solar", que: "Página web que pasó de 0 a 70 clics orgánicos al mes desde Google en las primeras semanas" },
  { slug: "resuelto-ia", cliente: "Resuelto (caso propio)", que: "Automatización y contenido con IA en nuestra marca" },
  { slug: "wong-cencosud", cliente: "Wong", que: "+300 piezas de contenido en año y medio", anterior: true },
  { slug: "redondos", cliente: "Redondos", que: "Campaña de Navidad que sumó +2.5M vistas en redes", anterior: true },
  { slug: "manana-me-caso", cliente: "Mañana Me Caso", que: "Redes sociales para el rodaje de una película", anterior: true },
];
