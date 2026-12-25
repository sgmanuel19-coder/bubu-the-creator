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
    para: "Estrategia, SEO, campañas en Google, Meta y TikTok, página web y tienda virtual. Contratas uno o los combinas.",
  },
  2: {
    n: "02",
    nombre: "Publicidad con IA y eventos",
    titulo: "Publicidad con IA y eventos para mostrar lo que vendes",
    para: "Spots con IA, cobertura audiovisual de tus eventos y videojuegos para tu stand.",
  },
  3: {
    n: "03",
    nombre: "Capacitación en IA",
    titulo: "Capacitación en IA para empresas",
    para: "Cuatro sesiones en vivo para que tu equipo cree sus propias soluciones con IA.",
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
    tagline: "¿Tu competencia aparece en Google y tú no? Definimos tus palabras clave, mejoramos tu web y creamos el contenido que falta.",
    taglineExterior: "Una web que aparece en Google cuando alguien busca lo que vende tu empresa.",
    problema:
      "Google suele mostrar primero las webs que responden con claridad a lo que la gente busca. Si la tuya todavía no lo hace, ahí tienes clientes por ganar.",
    desc: "Empezamos con una estrategia de palabras clave, a partir de lo que tu cliente busca antes de comprar. Mejoramos la velocidad, la estructura y los títulos de tu web, y creamos las páginas y contenidos que faltan. Cada mes medimos cuántas visitas terminan en un contacto y te explicamos los resultados.",
    resultado: [
      "La lista de lo que busca tu cliente antes de comprar",
      "Una web que Google puede leer, sin errores que la frenen",
      "Páginas que responden lo que te preguntan antes de comprar",
      "Visitas que siguen llegando aunque pauses los anuncios",
    ],
    incluye: [
      "Auditoría técnica de tu web",
      "Mapa de las búsquedas que hace tu cliente antes de comprar",
      "Correcciones técnicas de velocidad, estructura y títulos",
      "Páginas o contenidos que falten para cada búsqueda",
      "Seguimiento mensual en Search Console y Analytics",
    ],
    proceso: [
      { paso: "Diagnóstico", texto: "Analizamos tu web y definimos la estrategia de palabras clave, a partir de lo que tu cliente busca antes de comprar. De ahí sale qué página responde a cada búsqueda." },
      { paso: "Optimización", texto: "Corregimos los errores, los títulos y el orden de tu web, y hacemos las páginas que faltan." },
      { paso: "Seguimiento", texto: "Cada mes recibes un reporte con los datos de Google. Dice qué búsquedas suben, cuántas personas te contactan y qué ajustamos." },
    ],
    paraQuien:
      "Industrias, tiendas virtuales, clínicas, instituciones educativas y empresas de servicios cuyo cliente busca en Google antes de comprar, y que quieren depender menos de pagar cada visita.",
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
    tagline: "Una página web que explica lo que vendes, preparada para Google y pensada para que tu equipo de ventas reciba contactos.",
    problema:
      "Muchas webs se ven bien, pero reciben pocas visitas o no dejan claro cómo pedir una cotización. Son oportunidades de venta que se pueden recuperar.",
    desc: "Empezamos por entender cómo vende tu empresa y qué preguntan tus clientes. Con eso definimos la estrategia, las palabras clave y las herramientas que tu web necesita, sea un catálogo, una calculadora, una agenda o un formulario. Después escribimos los textos, la diseñamos, la programamos y medimos los contactos que trae.",
    resultado: [
      "Los textos escritos por nosotros, a partir de lo que tus clientes preguntan",
      "Una forma de pedir desde la página: WhatsApp, formulario o lo que use tu cliente",
      "La misma web cómoda en el celular y en la computadora",
      "El número de clics a WhatsApp y formularios, y de dónde llegaron",
    ],
    incluye: [
      "Estrategia: objetivo del sitio, arquitectura de contenido y palabras clave",
      "Diseño y desarrollo completo, adaptado a celular",
      "SEO desde el desarrollo: estructura, títulos y velocidad",
      "Medición de contactos configurada antes de publicar",
      "Textos orientados a conversión y contacto directo por WhatsApp",
    ],
    proceso: [
      { paso: "Estrategia", texto: "Estudiamos tu negocio, a tu competencia y lo que buscan tus clientes. De ahí sale el plan de tu web, con sus páginas, sus palabras clave y las herramientas que va a tener." },
      { paso: "Desarrollo", texto: "Escribimos, diseñamos y programamos a la vez. Vas viendo la página funcionando, en el celular y en la computadora." },
      { paso: "Lanzamiento", texto: "La publicamos con la medición lista. En la web de tu empresa también revisamos cómo la usa la gente y hacemos ajustes." },
    ],
    paraQuien:
      "Empresas cuyo cliente pregunta y compara antes de comprar, como industrias, clínicas, instituciones educativas y empresas de servicios.",
    factores: ["Landing o web corporativa", "Número de secciones", "Integraciones", "Contenido que hay que producir"],
    precio: null,
    stack: ["Next.js", "Tailwind CSS", "Vercel", "Google Search Console", "Google Analytics 4"],
    tags: ["Página de campaña (landing)", "Web de tu empresa", "Escribimos los textos", "Contamos los clics a WhatsApp"],
  },
  {
    n: "05",
    id: "spot-publicitario-ia",
    area: 2,
    accentRgb: "217,164,65",
    title: "Spot publicitario con IA",
    tagline: "Un comercial hecho con IA, sin set ni rodaje. Apruebas las escenas antes de producir.",
    problema:
      "Con el rodaje ya pagado, corregir una escena puede significar volver a grabar. Y muchas veces ya no queda presupuesto para lo que ibas a publicar el resto del mes.",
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
      { paso: "Dirección", texto: "Escribimos la idea y el guion, y preparamos una imagen de cada escena para que la apruebes." },
      { paso: "Producción", texto: "Creamos cada escena con IA y la corregimos hasta que combina con las demás." },
      { paso: "Acabado", texto: "Edición, color, sonido y exportación por formato. Recibes juntas todas las versiones de tu spot." },
    ],
    paraQuien:
      "Marcas con un momento comercial concreto (lanzamiento, temporada alta, cambio de imagen) que necesitan que la gente las recuerde.",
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
    tagline: "Filmación, fotografía y videos editados de tu evento. Y un videojuego o una demostración para tu stand si lo necesitas.",
    problema:
      "Una feria o un lanzamiento toma semanas de preparación y dura pocos días. Con un plan de contenido, también llega a quienes no pudieron ir.",
    desc: "Preparamos un plan estratégico de cobertura con tus objetivos y los momentos clave. Nos encargamos de la filmación y la fotografía desde el montaje hasta el cierre, y te entregamos videos cortos durante el evento. Después recibes las fotos editadas y un video resumen. Si quieres atraer más visitas a tu stand, sumamos una demostración, un videojuego o una barra y coordinamos a los proveedores.",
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
      { paso: "Plan estratégico", texto: "El plan reúne los objetivos, los momentos clave, las piezas que necesitas y, si hay activación, la experiencia de quien visita tu stand." },
      { paso: "Montaje y feria", texto: "Grabamos desde el montaje hasta el último día y te vamos entregando los videos cortos." },
      { paso: "Contenido", texto: "Editamos las fotos y el video resumen, para que publiques mientras el evento todavía se recuerda." },
    ],
    paraQuien:
      "Empresas con ferias, lanzamientos o convenciones en agenda que quieren tener qué publicar después del evento.",
    factores: ["Días de evento", "Bloques que se contratan", "Activación en el stand", "Piezas post-evento"],
    precio: null,
    stack: ["Notion", "CapCut Pro", "Adobe Premiere", "ElevenLabs"],
    tags: ["Fotos y videos del evento", "Videos para tus redes", "Video resumen", "Videojuegos para el stand"],
  },
];

// De los otros cuatro, solo la frase corta que sale en «Servicios relacionados».
const FRASES: Record<string, Partial<Servicio>> = {
  "google-ads": {
    tagline: "¿Inviertes en anuncios y no sabes cuál te trae clientes? Definimos la estrategia, optimizamos tus campañas y te explicamos los resultados.",
    taglineExterior: "Anuncios en Google, Meta y TikTok con medición: qué campaña trae contactos y cuál solo gasta.",
    problema: "Una campaña puede tener muchos clics y pocas consultas. Sin un análisis de los datos es difícil saber dónde conviene invertir más y qué hay que cambiar.",
    desc: "Definimos la estrategia, elegimos las palabras clave de quien está por comprar y escribimos los anuncios. Medimos los clics a WhatsApp, las llamadas y los formularios, optimizamos las campañas y movemos la inversión hacia lo que trae consultas. Cada mes traducimos los datos en decisiones que puedes entender.",
    resultado: ["Saber qué campaña trae clientes y cuál solo gasta", "El presupuesto puesto en lo que trae consultas", "Una cuenta a nombre de tu empresa, con todo su historial", "Cada mes, qué pasó y qué sigue, por escrito"],
    proceso: [
      { paso: "Conteo", texto: "Configuramos qué cuenta como consulta y acordamos la meta por escrito, antes de gastar." },
      { paso: "Encendido", texto: "Publicamos la campaña y los anuncios. Las dos primeras semanas los revisamos todos los días." },
      { paso: "Ajuste", texto: "Quitamos las búsquedas que no sirven y movemos el presupuesto hacia las que traen consultas. Cada mes recibes un reporte con los resultados y los próximos pasos." },
    ],
    tags: ["Google, Meta y TikTok", "Consultas contadas", "Objetivo por escrito", "Cuenta a tu nombre"],
  },
  "tienda-virtual": {
    tagline: "Diseñamos tu tienda virtual o tu catálogo online, con una página por producto y pago en línea o cotización por WhatsApp.",
    desc: "Un mismo equipo define la estrategia, diseña, programa y mide tu tienda, con una página por producto y filtros para encontrarlo rápido. Si tu cliente compra solo, lleva carrito y pago en línea. Si necesita asesoría, un botón para pedir la cotización por WhatsApp.",
    taglineExterior: "Una tienda virtual propia: una página por producto, con pago en línea o cotización por WhatsApp.",
  },
  "videojuegos-a-medida": {
    tagline: "Un videojuego con tu marca y tu producto, para que la gente pare en tu stand y entienda lo que vendes.",
    problema: "Un folleto o una charla técnica no siempre logran que alguien se detenga. Un videojuego le muestra tu producto mientras participa.",
    desc: "Creamos videojuegos de marca, retos para stands, simuladores y capacitaciones con puntaje. Partimos de tu objetivo, diseñamos la experiencia completa y la probamos antes del evento.",
  },
  "capacitacion-ia": {
    tagline: "Cuatro sesiones en vivo para que tu equipo cree soluciones con IA a la medida de su trabajo.",
    problema: "Muchas empresas ya usan inteligencia artificial, pero cada persona lo hace a su manera. Sin un método, los resultados cambian de una persona a otra y se pierde tiempo corrigiendo.",
    desc: "El programa es en vivo, presencial o remoto, y se trabaja con tu propia marca. Tu equipo aprende a plantear un problema, a darle a la IA la información correcta y a revisar lo que entrega. Lo dicta un equipo que usa IA todos los días en proyectos de marketing y publicidad.",
    resultado: ["Una guía de tu marca que la IA usa cada vez", "Una pieza de tu marca hecha durante la capacitación", "El calendario de contenido de los próximos 30 días", "Un equipo que ya no empieza de cero cada semana"],
    proceso: [
      { paso: "Diagnóstico", texto: "Vemos en qué trabaja tu equipo, qué herramientas usa y qué tareas le toman más tiempo." },
      { paso: "Capacitación", texto: "Cuatro sesiones en vivo, con explicación y trabajo sobre tu marca." },
      { paso: "Rutina", texto: "Tu equipo arma el calendario del mes siguiente y define quién revisa cada pieza." },
    ],
    paraQuien: "Jefes de marketing y de otras áreas con un equipo que ya usa IA, cada persona a su manera, y necesita un método común.",
    tags: ["Presencial o remoto", "Cuatro sesiones en vivo", "Marketing y otras áreas", "Con tu marca"],
  },
};

export const SERVICIOS: Servicio[] = SERVICIOS_BASE.map(
  (s) => APROBADOS.find((a) => a.id === s.id) ?? { ...s, ...FRASES[s.id] },
);
