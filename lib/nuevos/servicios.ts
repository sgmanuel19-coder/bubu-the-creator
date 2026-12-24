// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
import { SERVICIOS as SERVICIOS_BASE } from "@/lib/servicios";

// ============================================================
// SERVICIOS — DATA EDITABLE (tarjetas de /servicios)
//
// 2026-10-08: la cartera sigue la "Propuesta de rediseño web" revisada con
// los socios (PDF del 8-oct): 8 servicios en 3 áreas, una página por
// servicio en /servicios/[id]. Los ids son las URLs finales, elegidas por
// palabra clave (doc 07 §0) — cambiar un id cambia una URL indexada.
//
// Este archivo alimenta las tarjetas del índice. El contenido largo de cada
// página (oferta, casos, paquetes, FAQ) vive en lib/servicios-detalle.ts.
//
// Precios: solo los que ya están publicados en la página del servicio. El
// resto va en null → "Inversión a cotizar".
// ============================================================

export type AreaId = 1 | 2 | 3;

export const AREAS: Record<AreaId, { n: string; nombre: string; titulo: string; para: string }> = {
  1: {
    n: "01",
    nombre: "Marketing digital y ventas online",
    titulo: "Marketing digital para que te encuentren y te escriban",
    para: "Google Ads, SEO, páginas web y tiendas virtuales: lo que tu cliente ve cuando busca lo que vendes.",
  },
  2: {
    n: "02",
    nombre: "Publicidad con IA y eventos",
    titulo: "Publicidad con IA y eventos para mostrar lo que vendes",
    para: "El comercial de tu marca, los videos de tu feria y el juego que la gente prueba en tu stand.",
  },
  3: {
    n: "03",
    nombre: "Capacitación en IA",
    titulo: "Capacitación en IA para empresas",
    para: "Para que tu equipo haga su propio contenido con IA, sin depender de un proveedor para cada pieza.",
  },
};

export type Servicio = {
  n: string;
  id: string; // = slug de /servicios/[id]
  area: AreaId;
  // Acento propio del servicio, en RGB suelto para componer rgba() en CSS.
  // Paleta curada: tonos medios (nada neón) que funcionan sobre el fondo oscuro.
  accentRgb: string;
  title: string; // nombre corto: menú, tarjetas, migas de pan
  tagline: string; // frase de la tarjeta
  /** Versión sin conjugar en tú, para las páginas de anuncios fuera del Perú (/lp). */
  taglineExterior?: string;
  problema: string; // la tensión que abre el detalle
  desc: string; // qué hacemos
  resultado: string[]; // qué se lleva el cliente, en concreto
  incluye: string[];
  proceso?: { paso: string; texto: string }[];
  paraQuien?: string;
  factores?: string[]; // qué mueve la inversión
  precio: { desde: string; hasta?: string; nota?: string } | null;
  // Herramientas reales con las que se ejecuta el servicio. No son
  // entregables: es la cinta de "con qué está hecho".
  stack?: string[];
  tags: string[];
};

const APROBADOS: Servicio[] = [
  {
    n: "02",
    id: "posicionamiento-seo",
    area: 1,
    accentRgb: "0,169,196",
    title: "Posicionamiento SEO",
    tagline: "¿Tu competencia aparece en Google y tú no? Trabajamos las búsquedas que hace tu cliente antes de comprar.",
    taglineExterior: "Una web que aparece en Google cuando alguien busca lo que vende tu empresa.",
    problema:
      "Tu cliente escribe en Google justo lo que vendes y encuentra a tu competencia. Tu web existe, pero Google no entiende qué ofreces o prefiere otra respuesta. Y tú ni te enteras de las consultas que perdiste.",
    desc: "Hacemos la lista de lo que tu cliente busca antes de comprar y revisamos si tu web lo responde. Corregimos lo que la frena: que cargue lento, que los títulos no digan qué vendes, que Google no pueda leerla. Después hacemos las páginas que faltan, una por cada servicio o producto que la gente busca. Y medimos cuántas de esas visitas terminan en un contacto.",
    resultado: [
      "La lista de lo que busca tu cliente antes de comprar",
      "Una web que Google puede leer, sin errores que la frenen",
      "Páginas que responden lo que te preguntan antes de comprar",
      "Visitas que siguen llegando aunque pauses los anuncios",
    ],
    incluye: [
      "Auditoría técnica de tu web",
      "Mapa de las búsquedas que hace tu cliente antes de comprar",
      "Correcciones técnicas: velocidad, estructura, títulos y datos estructurados",
      "Páginas o contenidos que falten para cada búsqueda",
      "Seguimiento mensual en Search Console y Analytics",
    ],
    proceso: [
      { paso: "Diagnóstico", texto: "Revisamos qué frena a tu web y hacemos la lista de lo que busca tu cliente antes de comprar. Aquí se decide qué página responde a cada búsqueda." },
      { paso: "Optimización", texto: "Corregimos los errores, los títulos y el orden de tu web, y hacemos las páginas que faltan." },
      { paso: "Seguimiento", texto: "Cada mes recibes un reporte con los datos de Google: qué búsquedas suben, cuántas personas te contactan y qué ajustamos." },
    ],
    paraQuien:
      "Empresas con un mercado que busca en Google y que quieren depender menos de pagar cada visita.",
    factores: ["Estado técnico de la web", "Número de páginas a trabajar", "Competencia del sector", "Ritmo de contenido nuevo"],
    precio: null,
    stack: ["Google Search Console", "Google Analytics 4", "Google Tag Manager", "Planificador de Palabras Clave"],
    tags: ["Revisión de tu web", "Lo que busca tu cliente", "Páginas nuevas", "Ves cuántos te escriben"],
  },
  {
    n: "03",
    id: "diseno-paginas-web",
    area: 1,
    accentRgb: "46,158,107",
    title: "Diseño de páginas web",
    tagline: "¿Tu web existe y nadie te escribe? Hacemos la página de tu campaña o la web completa de tu empresa.",
    problema:
      "Tu web se ve bien, pero casi nadie llega. O llegan visitas, no entienden qué haces y se van. Mientras tanto, quien busca lo que vendes encuentra primero a tu competencia.",
    desc: "Empezamos por lo que tu cliente quiere saber antes de escribirte: qué haces, para quién, qué trabajos has hecho y cómo contactarte. Con eso escribimos los textos, diseñamos la página y la programamos para que Google entienda de qué trata. Y dejamos medido cuántas visitas terminan en un clic a WhatsApp o en un formulario. Así hicimos la web que estás viendo.",
    resultado: [
      "Textos que explican qué vendes, escritos para tu cliente y no copiados de una plantilla",
      "El botón de WhatsApp o el formulario siempre a la mano",
      "Una web que se ve y se usa bien en el celular, donde te buscan",
      "El número de personas que te contactan desde tu web",
    ],
    incluye: [
      "Estrategia: objetivo del sitio, arquitectura de contenido y palabras clave",
      "Diseño y desarrollo completo, adaptado a celular",
      "SEO desde el desarrollo: estructura, títulos y velocidad",
      "Medición de contactos configurada antes de publicar",
      "Textos orientados a conversión y contacto directo por WhatsApp",
    ],
    proceso: [
      { paso: "Estrategia", texto: "Definimos para qué va a servir tu web, qué páginas lleva y qué busca tu cliente en Google. Aquí se decide entre una página de campaña (landing), una web corporativa o una tienda virtual." },
      { paso: "Desarrollo", texto: "Diseñamos y programamos a la vez, para que la web cargue rápido y Google la entienda desde que se publica." },
      { paso: "Lanzamiento", texto: "Publicación, medición de contactos y ajustes con datos reales durante las primeras semanas." },
    ],
    paraQuien:
      "Empresas cuyo cliente busca en Google antes de comprar: servicios profesionales, B2B, industria, salud y educación.",
    factores: ["Landing o web corporativa", "Número de secciones", "Integraciones", "Contenido que hay que producir"],
    precio: null,
    stack: ["Next.js", "Tailwind CSS", "Vercel", "Google Search Console", "Google Analytics 4"],
    tags: ["Página de campaña (landing)", "Web de tu empresa", "Escribimos los textos", "Ves cuántos te escriben"],
  },
  {
    n: "05",
    id: "spot-publicitario-ia",
    area: 2,
    accentRgb: "217,164,65",
    title: "Spot publicitario con IA",
    tagline: "¿Necesitas un comercial para tu marca? Lo hacemos con IA, sin set ni rodaje, y apruebas las escenas antes de producir.",
    problema:
      "En un rodaje pagas actores, locación y equipo antes de ver una toma. Si algo no funciona, corregirlo puede significar volver a grabar. Y muchas veces ya no queda presupuesto para lo que ibas a publicar el resto del mes.",
    desc: "Te mostramos el guion y las imágenes de cada escena antes de producir. Si algo no te convence, se cambia ahí. Cuando lo apruebas, creamos el video completo, con el mismo personaje de principio a fin. Y si necesitas publicaciones para todo el mes, las hacemos con el estilo del spot, para que se reconozca que son de tu marca.",
    resultado: [
      "Un comercial sin actores ni locación, con la fecha de entrega por escrito",
      "Escenas que una cámara no puede filmar: el interior de un equipo, un proceso interno o la escala de una obra",
      "Versiones para TV, YouTube, Instagram, Facebook y video vertical",
      "Si lo contratas, videos, carruseles e imágenes para el mes, con el mismo estilo",
    ],
    incluye: [
      "Idea, guion e imágenes de cada escena",
      "Cada escena creada con IA, con el mismo rostro de principio a fin",
      "Edición, color, diseño sonoro, locución y música",
      "Contenido mensual: videos, carruseles e imágenes de marca",
      "Formatos y cortes listos para cada canal",
    ],
    proceso: [
      { paso: "Dirección", texto: "La idea, el guion y una imagen de cada escena. Nada se produce hasta que lo apruebas." },
      { paso: "Producción", texto: "Creamos cada escena con IA y la corregimos hasta que combina con las demás." },
      { paso: "Acabado", texto: "Edición, color, sonido y exportación por formato. Se entrega el paquete completo, no piezas sueltas." },
    ],
    paraQuien:
      "Marcas con un momento comercial concreto (lanzamiento, temporada alta, reposicionamiento) que necesitan que la gente las recuerde.",
    factores: ["Duración del spot", "Personajes que hablan en cámara", "Volumen de contenido mensual", "Locución y música"],
    precio: null,
    stack: ["Higgsfield", "Kling 3.0", "Seedance 2.0", "Nano Banana Pro", "ElevenLabs", "HeyGen", "Suno", "CapCut Pro", "DaVinci Resolve"],
    tags: ["Spots con IA", "Contenido mensual", "Versiones para TV y redes"],
  },
  {
    n: "06",
    id: "eventos-corporativos",
    area: 2,
    accentRgb: "224,112,92",
    title: "Eventos corporativos y ferias",
    tagline: "¿Qué te queda cuando termina la feria? Fotos y videos editados, y un juego o una demostración para tu stand si lo necesitas.",
    problema:
      "Pagaste el stand, el montaje y varios días de feria. Al terminar tienes una carpeta de fotos sin editar y ningún video para publicar. Solo se enteró quien pasó por ahí.",
    desc: "Vamos al montaje, a cada día de feria y al desmontaje. Grabamos y fotografiamos tu stand, tus productos y a la gente que te visita. Te entregamos videos cortos durante la feria, para que publiques mientras ocurre, y al final las fotos editadas y un video que resume todo. Si también quieres atraer visitas al stand, armamos la demostración, el juego o la barra y coordinamos a los proveedores.",
    resultado: [
      "Videos cortos para tus redes durante la feria",
      "Fotos editadas, listas para publicar",
      "Un video resumen que tus vendedores pueden mandar a sus clientes",
      "Si lo contratas, algo en tu stand que haga que la gente se detenga",
    ],
    incluye: [
      "Presencia en montaje y desmontaje",
      "Cobertura de cada día de feria en foto y video",
      "Videoreels editados para redes",
      "Activación de marca en el stand, si el evento la pide",
      "After movie y piezas post-evento",
    ],
    proceso: [
      { paso: "Concepto", texto: "Definimos qué quieres mostrar, qué videos necesitas y, si hay activación, qué va a hacer el visitante en tu stand." },
      { paso: "Montaje y feria", texto: "Grabamos desde el montaje hasta el último día y te vamos entregando los videos cortos." },
      { paso: "Contenido", texto: "Editamos las fotos y el video resumen, para que publiques mientras el evento todavía se recuerda." },
    ],
    paraQuien:
      "Empresas con ferias, lanzamientos o convenciones en agenda que quieren tener qué publicar después del evento.",
    factores: ["Días de evento", "Bloques que se contratan", "Activación en el stand", "Piezas post-evento"],
    precio: null,
    stack: ["Notion", "CapCut Pro", "Adobe Premiere", "ElevenLabs"],
    tags: ["Fotos y videos del evento", "Videos para tus redes", "Video resumen", "Juegos para el stand"],
  },
];

// De los otros cuatro, solo la frase corta que sale en «Servicios relacionados».
const FRASES: Record<string, Partial<Servicio>> = {
  "google-ads": {
    tagline: "¿Inviertes en anuncios y no sabes cuál te trae clientes? Te mostramos qué campaña trae contactos y cuál solo gasta.",
    taglineExterior: "Anuncios en Google con medición: qué campaña trae contactos y cuál solo gasta.",
  },
  "tienda-virtual": {
    tagline: "¿Vendes por chat y quieres tu propia tienda virtual? Una página por producto, con pago en línea o cotización por WhatsApp.",
    taglineExterior: "Una tienda virtual propia: una página por producto, con pago en línea o cotización por WhatsApp.",
  },
  "videojuegos-a-medida": {
    tagline: "¿Y si tu cliente entendiera tu producto jugando? Juegos para tu stand, tu marca o tu equipo.",
  },
  "capacitacion-ia": {
    tagline: "¿Tu equipo usa IA y todo sale genérico? Aprende en cuatro sesiones en vivo, con tu propia marca.",
  },
};

export const SERVICIOS: Servicio[] = SERVICIOS_BASE.map(
  (s) => APROBADOS.find((a) => a.id === s.id) ?? { ...s, ...FRASES[s.id] },
);
