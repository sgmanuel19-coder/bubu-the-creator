// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
// ============================================================
// SERVICIOS — CONTENIDO DE CADA PÁGINA (/servicios/[slug])
//
// Fusión de dos fuentes (2026-10-08):
//   · "Propuesta de rediseño web" revisada con los socios (PDF del 8-oct):
//     títulos por palabra clave (doc 07 §0), líder por servicio, problema en
//     forma de pregunta, maqueta del mecanismo, qué prometemos y qué no,
//     casos reales, FAQ, servicios relacionados y pendientes por página.
//   · Oferta de Resuelto: promesa, sacrificios que desarma, velocidad,
//     3 paquetes + configurador, y el portafolio con espacios por cargar.
//
// La página se cuenta en tres actos: I · la oferta, II · la prueba,
// III · la decisión. Componente: components/ServicioDetalle.tsx.
//
// ─ REVISIÓN vs PRODUCCIÓN ────────────────────────────────────
// Lo marcado con `requiereAutorizacion` y los `pendientes` solo se ven en
// local y en las previews de Vercel. En producción no salen.
//
// ─ PIEZAS POR CARGAR ─────────────────────────────────────────
// Una pieza "pendiente" se dibuja como un cuadro de storyboard que dice qué
// producir. Cuando la tengas, cámbiala por "video" o "imagen". Para esconder
// todos los pendientes: MOSTRAR_PENDIENTES = false.
//
// ⚠️ Los paquetes y variables de los 8 servicios son una propuesta de Claude
// sobre la oferta de cada uno: la PDF no los define. Validar con los socios.
// ============================================================

import { RESTO } from "@/lib/nuevos/servicios-resto";

export type Formato = "16/9" | "9/16" | "1/1" | "4/5";

export type Pieza =
  | { tipo: "video"; src: string; poster: string; titulo: string; detalle?: string; formato: Formato }
  | { tipo: "imagen"; src: string; titulo: string; detalle?: string; formato: Formato }
  | { tipo: "pendiente"; medio: "video" | "foto" | "captura"; titulo: string; detalle: string; formato: Formato };

export type Paquete = {
  nivel: 1 | 2 | 3;
  nombre: string;
  para: string;
  base?: string; // "Todo lo del Nivel 1, más:"
  incluye: string[];
  recomendado?: boolean;
  precio?: string; // "desde USD 350". Sin precio, se muestra "a cotizar"
};

export type Variable = { id: string; label: string; opciones: string[]; multiple?: boolean };

export type Lider = "manuel" | "julio" | "roberth";

// Maqueta del hero: muestra el mecanismo del servicio. Las de interfaz llevan
// el rótulo "vista de ejemplo, no datos reales"; la de medio es pieza real.
export type Mockup =
  | { tipo: "ads" | "seo" | "web" | "tienda" | "juego" | "programa" }
  | { tipo: "media"; src: string; poster: string; etiqueta: string }
  | { tipo: "captura"; src: string; alt: string; pie: string; href: string }
  | { tipo: "reel"; piezas: { src: string; poster: string; etiqueta: string }[] };

export type Destacado =
  | {
      tipo: "comparar";
      label: string;
      titulo: string;
      texto: string;
      columnas: { nombre: string; cuando: string; puntos: string[] }[];
      nota?: string;
    }
  | {
      tipo: "pasos";
      label: string;
      titulo: string;
      texto: string;
      pasos: { titulo: string; texto: string; seLlevan?: string }[];
      nota?: string;
      requiereAutorizacion?: boolean;
    }
  | {
      tipo: "panel";
      label: string;
      titulo: string;
      texto: string;
      items: string[];
    };

export type Caso = {
  cliente: string;
  sector: string;
  titulo: string;
  texto: string;
  servicios: string[];
  cifras?: string[];
  href?: string; // página del caso, si existe
  poster?: string;
  nuevo?: boolean;
  requiereAutorizacion?: boolean;
};

// Franja de marcas bajo el caso. Cada grupo dice qué relación hay: un logo sin
// rótulo se lee como cliente de este servicio. Sin `src` se escribe el nombre.
export type GrupoMarcas = { rotulo: string; marcas: { name: string; src?: string; ratio?: number }[] };

export type DetalleServicio = {
  // Cabecera (propuesta)
  h1: string;
  h1Acento: string; // remate del H1, en el color del servicio
  bajada: string;
  // <title> y meta description: ≤ 60 y ≤ 155 caracteres, sin la marca
  // (doc 12 de SEO). Si faltan, se usan el H1 y la bajada.
  tituloSeo?: string;
  descripcionSeo?: string;
  // Subtítulos de la página (H2). Cada uno lleva la búsqueda que trabaja y
  // una línea que la responde. Sustento por palabra clave: doc 82 de SEO.
  titulos: {
    video: { h2: string };
    oferta: { h2: string; texto: string };
    prueba: { h2: string; texto: string };
    decision: { h2: string; texto: string };
  };
  pregunta: string; // el problema, como pregunta
  cierre: string; // pregunta de cierre antes del CTA final
  marcas?: GrupoMarcas[];
  lidera: Lider[];
  mockup: Mockup;
  // VSL del servicio (video de venta de ~3 min, voz + motion). Va entre el
  // hero y el Acto I. Archivos en /videos/vsl y /images/vsl.
  vsl?: { src: string; poster: string; titulo: string; duracion: string };

  // Acto I — la oferta
  oferta: string;
  promesa: string;
  sin: { miedo: string; porque: string; como: string }[];
  velocidad: { primera: { cuando: string; que: string }; final: { cuando: string; que: string; etiqueta?: string } };
  destacado?: Destacado;
  // Párrafo que responde a las búsquedas cercanas al servicio.
  tambien?: { titulo: string; texto: string };
  // Sección a la vista con tres columnas y un enlace (hoy, GEO en la página de SEO).
  ampliacion?: {
    titulo: string;
    texto: string;
    columnas: { nombre: string; cuando: string; puntos: string[] }[];
    nota?: string;
    enlace?: { texto: string; href: string };
  };
  prometemos: string[];
  noPrometemos: { pregunta: string; respuesta: string };
  noEsPara: string;

  // Acto II — la prueba
  casos: Caso[];
  casoPendiente?: string;
  /** Sin caso de cliente publicado: qué sí se puede ver hoy y dónde. */
  pruebaPublica?: { texto: string; href: string; cta: string };
  portafolio: Pieza[];

  // Acto III — la decisión
  paquetes: [Paquete, Paquete, Paquete];
  notaPaquetes?: string;
  variables: Variable[];
  faq: { p: string; r: string }[];
  relacionados: { titulo: string; texto: string; ids: string[] };

  pendientes: string[];
  borrador?: boolean;
};

export const MOSTRAR_PENDIENTES = true;

export const LIDERES: Record<Lider, { nombre: string; foto: string; rol: string }> = {
  manuel: { nombre: "Manuel Severo", foto: "/images/equipo/manuel.jpg", rol: "Dirección creativa y producción IA" },
  julio: { nombre: "Julio Peña", foto: "/images/equipo/julio.jpg", rol: "Dirección de arte y desarrollo" },
  roberth: { nombre: "Roberth Reyes", foto: "/images/equipo/roberth.jpg", rol: "Estrategia digital y eventos" },
};

const PENDIENTE_PAQUETES =
  "Paquetes y variables propuestos por Claude sobre la oferta del servicio: la PDF del 8-oct no los define. Validar niveles y nombres con los socios.";

const PROPIOS: Record<string, DetalleServicio> = {
  // ════════════════════════════════════════════════════════════
  // 01 · GOOGLE ADS
  // ════════════════════════════════════════════════════════════
  "posicionamiento-seo": {
    borrador: true,
    h1: "Agencia y consultor SEO",
    h1Acento: "para que tus clientes te encuentren en Google",
    tituloSeo: "Consultor y agencia SEO en Lima para empresas",
    descripcionSeo:
      "Revisamos tu web, elegimos las búsquedas que hace tu cliente antes de comprar y le asignamos una página a cada una. Cada mes ves cuáles suben.",
    bajada:
      "Te buscan en Google y encuentran a tu competencia. Somos una agencia de marketing y publicidad con IA y, como agencia SEO, trabajamos para cambiarlo. Definimos tus palabras clave, mejoramos tu web, creamos el contenido que falta y te entregamos reportes que te enseñamos a leer.",
    titulos: {
      video: { h2: "¿Qué se trabaja en tu web para mejorar su posicionamiento SEO? Míralo en este video" },
      oferta: { h2: "Un servicio SEO que parte de lo que tu cliente escribe antes de comprar", texto: "Elegimos esas búsquedas, le damos una página a cada una y cada mes ves cuáles suben." },
      prueba: { h2: "Un caso de posicionamiento SEO, de 0 a 70 clics orgánicos al mes", texto: "Una web nueva que hoy recibe clics orgánicos desde Google. Mira cómo creció en sus primeras semanas." },
      decision: { h2: "Un plan para tu equipo o la gestión SEO completa", texto: "Empieza con el diagnóstico y su plan de trabajo, o déjanos también la ejecución y el reporte de cada mes." },
    },
    pregunta: "¿Por qué tu empresa no aparece en Google cuando te buscan?",
    cierre: "Busca en Google lo que vendes. Si tu competencia aparece antes que tú, trabajemos para cambiarlo.",
    marcas: [
      { rotulo: "También hicimos SEO, videos y cobertura de ferias para", marcas: [
        { name: "Livoltek", src: "/images/clientes/livoltek.svg", ratio: 5.88 },
        { name: "Hexing Group", src: "/images/clientes/hexing.png", ratio: 5.51 },
      ] },
    ],
    lidera: ["roberth"],
    mockup: { tipo: "seo" },
    vsl: { src: "/videos/vsl/vsl-02-posicionamiento-seo.mp4", poster: "/images/vsl/vsl-02-posicionamiento-seo.jpg", titulo: "El libro sin portada", duracion: "3:00" },
    oferta: "Que las visitas de Google terminen en consultas",
    promesa:
      "Que te encuentre quien está por comprar lo que vendes y te contacte, sin pagarle a Google por cada clic.",
    sin: [
      {
        miedo: "Pagar cada visita para siempre",
        porque: "Los anuncios traen consultas mientras pagas. Cuando paras, se acaban.",
        como: "Las visitas que llegan por SEO no se pagan por clic.",
      },
      {
        miedo: "Tener más visitas y los mismos clientes",
        porque: "Mucha gente busca para informarse, no para comprar.",
        como: "Elegimos lo que escribe quien ya quiere contratar y medimos cuántos te contactan.",
      },
      {
        miedo: "No saber si mejorar tu web o hacer una nueva",
        porque: "Cada web es distinta. Algunas mejoran con ajustes y en otras el código complica tanto el trabajo que conviene empezar de nuevo.",
        como: "Revisamos el código, la velocidad y la estructura, y te recomendamos lo que mejor aprovecha tu inversión, con las razones por escrito.",
      },
    ],
    velocidad: {
      primera: { cuando: "Mes 1", que: "Tu estrategia de palabras clave, con la página que responde a cada búsqueda, y las primeras mejoras en tu web." },
      final: { etiqueta: "Cuando suele notarse", cuando: "Mes 3 a 6", que: "El SEO suele empezar a notarse. El ritmo depende de tu competencia y del estado de tu web." },
    },
    destacado: {
      tipo: "comparar",
      label: "SEO o anuncios",
      titulo: "¿SEO o Google Ads? Qué le conviene a tu empresa",
      texto: "Google Ads te muestra mientras pagas. El SEO tarda más, pero sus visitas no se cobran por clic.",
      columnas: [
        {
          nombre: "Google Ads",
          cuando: "Para vender a quien busca hoy",
          puntos: ["Puedes aparecer apenas Google aprueba la campaña", "Pagas cada clic", "Se apaga cuando dejas de pagar"],
        },
        {
          nombre: "Posicionamiento SEO",
          cuando: "Para aparecer sin pagar cada clic",
          puntos: ["Tarda de tres a seis meses en notarse", "No pagas cada visita", "Lo ganado se mantiene con trabajo mensual"],
        },
      ],
      nota: "Puedes usar los dos. Los anuncios te traen consultas mientras el SEO empieza a dar resultado.",
    },
    tambien: {
      titulo: "¿Consultor SEO o agencia SEO? En Resuelto tienes los dos",
      texto:
        "Como consultores analizamos tu web, definimos la estrategia y acompañamos a tu equipo con un plan de trabajo. Como agencia nos encargamos también de las mejoras técnicas, el contenido y la medición. En los dos casos te explicamos lo que encontramos y qué significa cada dato.",
    },
    ampliacion: {
      titulo: "Agencia SEO y GEO, para aparecer en Google y en la IA",
      texto:
        "En diciembre de 2026 le preguntamos diez veces a la IA de Google qué empresa de uniformes industriales recomendaba y nos dio 20 nombres distintos. El GEO busca que esas respuestas, y las de ChatGPT o Gemini, nombren a tu empresa. Como agencia SEO y GEO, lo incluimos en tu posicionamiento. Usamos IA para analizar las búsquedas y comparar tu web con las que aparecen primero, y nuestro equipo revisa cada resultado y define la estrategia.",
      columnas: [
        {
          cuando: "Estrategia",
          nombre: "Las preguntas de tu cliente",
          puntos: [
            "Elegimos las preguntas que haría quien busca lo que vendes",
            "Las hacemos varias veces en ChatGPT, Gemini y Google",
            "Analizamos si te nombran, qué dicen de ti y a quién más recomiendan",
          ],
        },
        {
          cuando: "Contenido",
          nombre: "Información que la IA puede usar",
          puntos: [
            "Páginas que responden esas preguntas con datos propios de tu empresa",
            "Los mismos servicios, dirección y horario en tu web y en tu ficha de Google",
            "Correcciones técnicas para que los buscadores lean bien tu web",
          ],
        },
        {
          cuando: "Reporte",
          nombre: "Resultados que entiendes",
          puntos: [
            "Repetimos las mismas preguntas cada mes",
            "Comparamos en cuántas respuestas aparece tu empresa",
            "Te explicamos qué cambió y qué vamos a mejorar",
          ],
        },
      ],
      nota: "Ninguna agencia controla lo que responde una IA, y la misma pregunta puede dar nombres distintos. Por eso miramos varias respuestas antes de sacar conclusiones.",
      enlace: { texto: "Mira la prueba que hicimos con la IA de Google", href: "/noticias/seo-y-geo-aparecer-en-la-ia" },
    },
    prometemos: [
      "Un diagnóstico técnico y un mapa de búsquedas por escrito",
      "Cada búsqueda importante asignada a una página",
      "Medición de qué visitas terminan en contacto",
      "Un reporte mensual de qué sube y qué ajustamos",
    ],
    noPrometemos: {
      pregunta: "¿Una agencia SEO te puede asegurar el primer lugar en Google?",
      respuesta:
        "No. Ninguna agencia controla el algoritmo de Google, por eso no puede asegurarte el primer lugar. Lo que sí prometemos es el trabajo técnico y de contenido, medido mes a mes con los datos del propio Google.",
    },
    noEsPara: "Quien necesita consultas este mes y no puede esperar. Para eso está Google Ads.",
    casos: [
      {
        cliente: "ANDET Solar",
        sector: "Equipos solares",
        titulo: "Una marca nueva que ya recibe visitas orgánicas desde Google",
        texto: "Escribimos páginas para sus equipos, y una guía y artículos que explican las tarifas de luz, que es parte de lo que la gente busca.",
        servicios: ["Diseño de páginas web", "Posicionamiento SEO"],
        cifras: ["De 0 a 70 clics orgánicos al mes desde Google en las primeras semanas", "Sin contar los clics de anuncios. Datos de Google Search Console, 2026"],
        href: "/casos/andet-solar",
        poster: "/images/casos/andet-solar.jpg",
      },
    ],
    portafolio: [
      {
        tipo: "pendiente", medio: "captura", formato: "16/9",
        titulo: "Búsquedas que suben",
        detalle: "Captura de Search Console con la evolución de impresiones y clics de un sitio trabajado.",
      },
      {
        tipo: "pendiente", medio: "captura", formato: "1/1",
        titulo: "Antes y después",
        detalle: "La posición de una búsqueda clave antes y después de la optimización.",
      },
      {
        tipo: "pendiente", medio: "captura", formato: "16/9",
        titulo: "Auditoría técnica",
        detalle: "Una página del diagnóstico entregado: errores encontrados y prioridad de cada uno.",
      },
    ],
    paquetes: [
      {
        nivel: 1,
        nombre: "Diagnóstico SEO",
        para: "Saber qué frena a tu web y qué búsquedas te conviene trabajar.",
        incluye: [
          "Auditoría técnica de tu web",
          "Mapa de las búsquedas que hace tu cliente antes de comprar",
          "Revisión de cómo aparece tu empresa en las respuestas de la IA",
          "Plan priorizado: qué se corrige y en qué orden",
          "Reunión de lectura del diagnóstico",
        ],
      },
      {
        nivel: 2,
        nombre: "Posicionamiento mensual",
        para: "Hacemos lo que pide el diagnóstico y seguimos trabajando tu web cada mes.",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "Correcciones técnicas de velocidad, estructura y títulos",
          "Páginas o contenidos que falten para cada búsqueda",
          "Medición de visitas que terminan en contacto",
          "Cada mes, qué búsquedas subieron, con los datos de Google",
          "Cada mes, en cuántas de las respuestas de IA que revisamos aparece tu empresa",
        ],
        recomendado: true,
      },
      {
        nivel: 3,
        nombre: "A medida",
        para: "Catálogos grandes, varias sedes o varios países.",
        base: "Sobre el Posicionamiento mensual:",
        incluye: [
          "SEO para tiendas virtuales y catálogos grandes",
          "SEO local para varias sedes",
          "Sitios en más de un idioma o país",
          "Ritmo de contenido intensivo",
        ],
      },
    ],
    variables: [
      { id: "web", label: "Tu web hoy", opciones: ["Tengo web", "No tengo web"] },
      { id: "paginas", label: "Páginas a trabajar", opciones: ["Hasta 10", "11 a 50", "Más de 50"] },
      { id: "alcance", label: "Alcance", opciones: ["Lima", "Todo el Perú", "Varios países"] },
      { id: "contenido", label: "Ritmo de contenido", opciones: ["Bajo", "Medio", "Alto"] },
    ],
    faq: [
      {
        p: "¿Cuánto tarda el posicionamiento SEO?",
        r: "El SEO suele notarse entre el tercer y el sexto mes, y a veces antes, como en el caso que ves en esta página. Depende de tu competencia y del estado de tu web. Si no puedes esperar, Google Ads puede mostrarte apenas Google aprueba la campaña, mientras el SEO crece.",
      },
      {
        p: "¿Qué diferencia hay entre SEO y Google Ads?",
        r: "Google Ads puede mostrarte apenas Google aprueba la campaña y pagas cada clic. El SEO tarda meses, pero las visitas que gana llegan sin pagar cada una. Puedes usar los dos a la vez.",
      },
      {
        p: "¿Necesito una web nueva para hacer SEO?",
        r: "No necesariamente. El diagnóstico dice si tu web actual se puede corregir o si conviene rehacerla, y por qué.",
      },
      {
        p: "¿Cómo sé si el SEO está funcionando?",
        r: "Cada mes ves en Search Console y Analytics qué búsquedas suben, cuántas visitas llegan desde Google y cuántas terminan en un contacto.",
      },
      {
        p: "¿Hacen GEO o SEO para ChatGPT y otras herramientas de IA?",
        r: "Sí. En el diagnóstico revisamos cómo apareces hoy, y en el posicionamiento mensual lo trabajamos y lo medimos en ChatGPT, Gemini y Google. Google explica que prepararse para las respuestas con IA de su buscador sigue siendo SEO, así que ese trabajo sirve para sus resultados de siempre y para sus respuestas con IA.",
      },
    ],
    relacionados: {
      titulo: "Servicios que se combinan con el posicionamiento SEO",
      texto:
        "El SEO necesita una web que Google pueda leer y que convenza a quien llega. Y mientras crece, Google Ads trae las consultas del mes.",
      ids: ["diseno-paginas-web", "google-ads"],
    },
    pendientes: [
      "Página nueva: el SEO se separó de Google Ads el 8-oct. Validar el alcance real (qué entregables se dan cada mes) y quién lo lidera.",
      "Caso con datos de Search Console y permiso del cliente. Alternativa: el propio sitio de Resuelto cuando tenga línea base.",
      PENDIENTE_PAQUETES,
    ],
  },
  "diseno-paginas-web": {
    h1: "Diseño de páginas web para empresas",
    h1Acento: "que quieren atraer clientes y vender más",
    tituloSeo: "Diseño web en Lima, páginas web para empresas",
    descripcionSeo:
      "Estrategia, textos, diseño, programación, SEO y medición. Una página web que ayuda a tu equipo de ventas a conseguir clientes.",
    bajada:
      "Una web puede verse muy bien y aun así no traer consultas. Creamos la página web de tu empresa para que tus clientes te encuentren, entiendan lo que ofreces y pidan una cotización. Somos una agencia de marketing y publicidad con IA y nos encargamos de todo el diseño web, desde la estrategia y los textos hasta la programación, el SEO y la medición de los clics a WhatsApp y los formularios.",
    titulos: {
      video: { h2: "¿Por qué hay webs bonitas que nadie encuentra? Míralo en «La puerta pintada»" },
      oferta: { h2: "Una página web que se convierte en una herramienta más para tu equipo de ventas", texto: "Explica lo que vendes, ayuda a elegir y le entrega a tu vendedor los datos de quien ya está interesado." },
      prueba: { h2: "Cinco páginas web en línea y siete diseños más, cada uno para su rubro", texto: "Mira un caso completo y cómo cambia el diseño según la forma de comprar de cada cliente." },
      decision: { h2: "Empieza con una sola página o con la web completa de tu empresa", texto: "Depende de cuántos productos o servicios ofreces y de lo que tu cliente necesita ver antes de escribirte." },
    },
    pregunta: "¿Cómo lograr que tu página web te traiga clientes?",
    cierre: "Recorre tu web desde el celular, como lo haría un cliente nuevo. Si ves algo que se puede aprovechar mejor, lo trabajamos contigo.",
    lidera: ["julio"],
    mockup: { tipo: "web" },
    vsl: { src: "/videos/vsl/vsl-03-diseno-paginas-web.mp4", poster: "/images/vsl/vsl-03-diseno-paginas-web.jpg", titulo: "La puerta pintada", duracion: "2:52" },
    oferta: "Que tu equipo hable con clientes que ya conocen tu oferta",
    promesa:
      "La web presenta tu empresa, resuelve las primeras dudas y registra los clics a WhatsApp y los formularios enviados. Así tu equipo de ventas puede dedicar la conversación a cotizar y cerrar.",
    sin: [
      {
        miedo: "No saber cuántos contactos trae tu web",
        porque: "Sin medición, no sabes qué consultas llegan por ella.",
        como: "Contamos los clics a WhatsApp y los formularios enviados desde el día que se publica.",
      },
      {
        miedo: "Rehacer la web para salir en Google",
        porque: "Pasa cuando las búsquedas se revisan al final, con la web ya hecha.",
        como: "Antes de diseñar elegimos qué página responde a cada búsqueda de tu cliente.",
      },
      {
        miedo: "Un proyecto que se queda a medias",
        porque: "Pasa cuando nadie acordó qué se entrega ni cuándo.",
        como: "Antes de empezar recibes por escrito las entregas y sus fechas.",
      },
    ],
    velocidad: {
      primera: { cuando: "Antes de diseñar", que: "La lista de páginas con lo que dirá cada una y la búsqueda a la que responde. La apruebas antes de diseñar." },
      final: { cuando: "El día que se publica", que: "Tu web en línea, con los clics a WhatsApp y los formularios ya contándose." },
    },
    destacado: {
      tipo: "comparar",
      label: "Tipos de página web",
      titulo: "¿Página de campaña, web de empresa o tienda virtual? Depende de cómo te compran",
      texto: "Mira de dónde llega tu cliente y qué necesita ver antes de decidirse.",
      columnas: [
        {
          nombre: "Página de campaña (landing)",
          cuando: "Una campaña o un servicio",
          puntos: ["Una sola página para un solo producto o servicio", "Aquí llega quien toca tu anuncio", "Útil para probar algo nuevo antes de hacer la web completa"],
        },
        {
          nombre: "Web de tu empresa",
          cuando: "Tu empresa completa",
          puntos: ["Servicios, casos, equipo y contacto", "Una página por servicio, porque cada uno se busca distinto", "Conviene si tu cliente te compara con otros antes de llamar"],
        },
        {
          nombre: "Tienda virtual",
          cuando: "Vender productos en línea",
          puntos: ["Una ficha por producto", "Pago en línea o cotización por WhatsApp", "Tu cliente elige y paga sin esperar respuesta"],
        },
      ],
    },
    tambien: {
      titulo: "Diseño y desarrollo de páginas web con un solo equipo, sin coordinar a tres proveedores",
      texto:
        "Nos encargamos de la creación de tu página web completa. Un mismo equipo define la estrategia, escribe, diseña y programa, así los cambios se piden una sola vez. ¿Ya tienes la propuesta de otra agencia de diseño web? Tráela y comparamos juntos qué incluye cada una.",
    },
    prometemos: [
      "Las entregas y sus fechas, antes de empezar",
      "Títulos y textos preparados para las búsquedas de tu cliente",
      "El conteo de clics a WhatsApp y formularios",
      "La velocidad de la página, medida con la herramienta de Google en cada entrega",
    ],
    noPrometemos: {
      pregunta: "¿Una web nueva te asegura salir primero en Google?",
      respuesta:
        "No, y nadie puede asegurártelo. El puesto depende también de tu competencia y de tu contenido, y suele tomar meses. Si necesitas consultas mientras tanto, se puede sumar Google Ads.",
    },
    noEsPara: "Quien solo necesita tener una página publicada. Le conviene armarla en una plataforma.",
    casos: [
      {
        cliente: "Web de equipos solares",
        sector: "Equipos solares para tiendas e instaladores",
        titulo: "El cliente calcula qué equipo necesita y pide el precio, sin llamar",
        texto: "Era una marca nueva y no tenía web. Escribimos, diseñamos y programamos más de 50 páginas, con una calculadora que usa las tarifas de luz de Osinergmin.",
        servicios: ["Diseño de páginas web", "Posicionamiento SEO"],
        cifras: ["Más de 50 páginas con calculadora", "Clics a WhatsApp y formularios medidos"],
        href: "/casos/andet-solar",
        poster: "/images/casos/andet-solar.jpg",
      },
    ],
    pruebaPublica: {
      texto: "También puedes entrar a las webs de Grimm Store, Circuito Media y ROCOL4, y a la de Livoltek Perú, un trabajo previo de nuestro equipo. Hay siete diseños más, de una ferretería a una pastelería. La web que estás leyendo también la hicimos nosotros.",
      href: "/casos?portafolio=web",
      cta: "Ver todas las páginas web",
    },
    portafolio: [
      {
        tipo: "pendiente", medio: "captura", formato: "16/9",
        titulo: "Sitio corporativo · escritorio",
        detalle: "Captura completa de la portada de un sitio publicado, con su enlace en vivo.",
      },
      {
        tipo: "pendiente", medio: "video", formato: "9/16",
        titulo: "Vista en celular",
        detalle: "Grabación de pantalla de 10 segundos haciendo scroll por el mismo sitio.",
      },
      {
        tipo: "pendiente", medio: "video", formato: "16/9",
        titulo: "Recorrido del sitio",
        detalle: "Grabación de 20 a 30 segundos navegando de la portada al contacto.",
      },
      {
        tipo: "pendiente", medio: "captura", formato: "1/1",
        titulo: "Velocidad medida",
        detalle: "La puntuación de PageSpeed del sitio publicado, en celular.",
      },
    ],
    paquetes: [
      {
        nivel: 1,
        nombre: "Página de campaña (landing)",
        para: "Una página para un producto, un servicio o una promoción.",
        incluye: [
          "Responde lo que más te preguntan sobre ese producto o servicio",
          "Los textos, el diseño y la programación",
          "Botón de WhatsApp y formulario, con sus clics contados",
          "Preparada para que Google la lea",
        ],
      },
      {
        nivel: 2,
        nombre: "Web de tu empresa",
        para: "Tu empresa completa, con una página para cada servicio que vendes.",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "La lista de páginas y la búsqueda que responde cada una",
          "Servicios, casos, equipo y contacto",
          "Una página para cada servicio: qué incluye, para quién es y cómo pedirlo",
          "Ajustes después de publicar, según lo que hace la gente en tu web",
        ],
        recomendado: true,
      },
      {
        nivel: 3,
        nombre: "A medida",
        para: "Cuando la web tiene que calcular, vender o conectarse con lo que ya usas.",
        base: "Sobre la web de tu empresa:",
        incluye: [
          "Una calculadora, una agenda o un comparador hecho para tu negocio",
          "Tienda virtual o catálogo dentro del mismo sitio",
          "Sitio en más de un idioma",
          "Conexión con tus reservas o con el sistema donde llevas a tus clientes",
          "Varias marcas o sitios",
        ],
      },
    ],
    variables: [
      { id: "tipo", label: "Tipo de sitio", opciones: ["Página de campaña", "Web de empresa", "Web con tienda virtual"] },
      { id: "secciones", label: "Secciones", opciones: ["Hasta 5", "6 a 10", "Más de 10"] },
      { id: "contenido", label: "Contenido", multiple: true, opciones: ["Ya lo tengo", "Lo escriben ustedes", "Necesito fotos o video"] },
      { id: "integraciones", label: "Conectar con", multiple: true, opciones: ["Sistema de clientes", "Reservas", "WhatsApp Business"] },
      { id: "idioma", label: "Idiomas", opciones: ["Español", "Español + inglés"] },
    ],
    faq: [
      {
        p: "¿Mi página web va a salir en Google?",
        r: "Preparamos los títulos, los textos, la estructura y la velocidad desde el inicio. El puesto depende también de tu competencia y suele tomar meses de trabajo constante.",
      },
      {
        p: "¿Cuánto demora el diseño de una página web?",
        r: "Depende de cuántas páginas sean y de cuánto haya que escribir o fotografiar. Antes de empezar recibes las fechas de cada entrega por escrito.",
      },
      {
        p: "¿Qué diferencia hay entre una landing y una web corporativa?",
        r: "La landing es una sola página para una campaña, y quien toca tu anuncio llega ahí. La web corporativa presenta toda tu empresa, con una página para cada servicio.",
      },
      {
        p: "¿También hacen tiendas virtuales?",
        r: "Sí. Cada producto tiene su página, y tu cliente paga en línea o te pide la cotización por WhatsApp.",
      },
      {
        p: "¿Con qué tecnología hacen las páginas web?",
        r: "Las programamos con Next.js, la misma herramienta con la que está hecha esta web, porque cargan rápido. Las visitas y los clics se cuentan con Google Analytics.",
      },
    ],
    relacionados: {
      titulo: "Cómo hacer que más gente entre a tu página",
      texto:
        "Con Google Ads apareces pagando cada clic. Con SEO no pagas el clic, aunque toma más tiempo.",
      ids: ["google-ads", "posicionamiento-seo"],
    },
    pendientes: [
      "Casos de web con enlace en vivo (Julio): Grimm Store y Kalimbo están en /sobre-mi, falta confirmar que se muestran como caso.",
      "Plazos reales por tipo de proyecto (landing, corporativa). El texto no promete días.",
      "Definir a nombre de quién quedan dominio y hosting, y decirlo en la página si es a nombre del cliente.",
      "\"Carga en menos de dos segundos en celular\" se retiró como promesa: medirlo con PageSpeed en cada entrega antes de publicarlo.",
      PENDIENTE_PAQUETES,
    ],
  },
  "spot-publicitario-ia": {
    h1: "Productora audiovisual con IA",
    h1Acento: "para spots y videos publicitarios, sin set ni rodaje",
    tituloSeo: "Productora audiovisual con IA para spots y videos",
    descripcionSeo:
      "Spots y videos con inteligencia artificial, sin set ni rodaje. Escribimos el guion, apruebas cada escena y recibes versiones para TV, YouTube y redes.",
    bajada:
      "Somos una productora audiovisual con IA. Escribimos la idea y el guion, creamos cada escena con inteligencia artificial y te entregamos el spot terminado, sin set ni rodaje. Ves y apruebas cómo quedará antes de producir, y lo recibes en los formatos de televisión, YouTube y redes.",
    titulos: {
      video: { h2: "Un spot publicitario con IA también empieza por un buen guion" },
      oferta: { h2: "Una productora audiovisual con IA que te muestra cada escena antes de producirla", texto: "Escribimos el guion, creamos las escenas, ponemos el sonido y te entregamos el video en cada formato." },
      prueba: { h2: "El comercial con IA de WIN para el Mundial y otros videos publicitarios", texto: "Lee qué necesitaba cada marca y mira cómo quedó." },
      decision: { h2: "¿Un solo spot o también el contenido del mes?", texto: "Con el contenido del mes, tus publicaciones salen con el mismo estilo del spot." },
    },
    pregunta: "¿Y si tu spot publicitario no te gusta cuando ya está grabado?",
    cierre: "Tu competencia vende algo parecido. Hagamos el spot por el que te recuerden a ti.",
    lidera: ["manuel", "julio"],
    mockup: {
      tipo: "reel",
      piezas: [
        { src: "/videos/comercial-12.mp4", poster: "/images/portfolio/posters/comercial-12.jpg", etiqueta: "WIN Internet" },
        { src: "/videos/comercial-13.mp4", poster: "/images/portfolio/posters/comercial-13.jpg", etiqueta: "Espacio, pieza propia" },
        { src: "/videos/comercial-14.mp4", poster: "/images/portfolio/posters/comercial-14.jpg", etiqueta: "Moda, pieza propia" },
        { src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", etiqueta: "Botas, pieza propia" },
        { src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", etiqueta: "Acceso Smart Perú" },
      ],
    },
    vsl: { src: "/videos/vsl/vsl-05-spot-publicitario-ia.mp4", poster: "/images/vsl/vsl-05-spot-publicitario-ia.jpg", titulo: "El set vacío", duracion: "4:16" },
    oferta: "Un spot que apruebas antes de producirlo",
    promesa:
      "Un comercial con tu producto y tu historia, aprobado por ti escena por escena. Si también necesitas publicaciones para el mes, salen con el mismo estilo.",
    sin: [
      {
        miedo: "Pagar un rodaje completo",
        porque: "Actores, locación y equipo se pagan aunque tu spot dure 15 segundos.",
        como: "Cada escena se crea con IA y la dirige nuestro equipo.",
      },
      {
        miedo: "Recibir un video con IA que se ve genérico",
        porque: "Pasa cuando se juntan clips sueltos sin un guion detrás.",
        como: "Primero apruebas el guion y las imágenes de cada escena. Recién ahí producimos.",
      },
      {
        miedo: "Un spot sin contenido que lo acompañe",
        porque: "El presupuesto se va en un solo video y el resto del mes no hay nada.",
        como: "Si lo contratas, las publicaciones del mes salen con el mismo estilo del spot.",
      },
    ],
    velocidad: {
      primera: { cuando: "Primero", que: "El guion y una imagen de cada escena, para que veas cómo quedará y lo apruebes." },
      final: { cuando: "En la fecha de tu propuesta", que: "El spot terminado y exportado para cada canal." },
    },
    tambien: {
      titulo: "¿No necesitas un spot? También hacemos video corporativo e institucional",
      texto:
        "Hacemos el video corporativo que abre tus reuniones, el video institucional que cuenta qué hace tu empresa y el video publicitario con IA de una campaña. La publicidad con IA para empresas también muestra lo que una cámara no alcanza, como el interior de un equipo o la escala de una obra. Como productora audiovisual con IA, escribimos el guion, lo apruebas y recién ahí producimos.",
    },
    prometemos: [
      "El guion y las imágenes de cada escena se aprueban antes de producir",
      "El mismo personaje en todas las escenas",
      "El spot en los formatos que pide cada canal",
      "Te decimos siempre qué partes se hicieron con IA",
    ],
    noPrometemos: {
      pregunta: "¿Un video hecho con IA siempre se ve como un comercial?",
      respuesta:
        "No. Sin un guion y sin criterio de color y sonido, la IA produce clips genéricos. Lo que cambia el resultado es la dirección, y en cada spot la hace nuestro equipo.",
    },
    noEsPara: "Quien busca solo volumen de publicaciones para redes, sin una idea detrás.",
    casos: [
      {
        cliente: "WIN Internet",
        sector: "Telecomunicaciones",
        titulo: "Más de tres años de comunicación digital",
        texto: "Su contenido de cada mes en TikTok y su comercial con IA para el Mundial, con Fibrín, el personaje de la marca.",
        servicios: ["Contenido mensual", "Spot publicitario con IA"],
        cifras: ["+2.5M vistas al año en TikTok, sin pauta (dato de 2026)", "+99 piezas publicadas", "+3 años de trabajo"],
        href: "/casos/win-internet",
        poster: "/images/portfolio/posters/comercial-04.jpg",
      },
      {
        cliente: "Livoltek",
        sector: "Energía solar",
        titulo: "Un sistema de energía solar explicado en un video con IA",
        texto: "Un video con IA que explica de forma sencilla todo un sistema de energía solar, con el equipo que convierte la energía, la batería que la guarda y el medidor que la registra.",
        servicios: ["Spot publicitario con IA", "Eventos corporativos y ferias"],
        href: "/casos/livoltek",
        poster: "/images/portfolio/posters/trad-comerciales-02.jpg",
      },
      {
        cliente: "Wellmax",
        sector: "Iluminación LED",
        titulo: "Contenido de marca hecho con IA",
        texto: "Videos de producto e historias de marca para un catálogo amplio de luces LED.",
        servicios: ["Contenido mensual con IA"],
        href: "/casos/wellmax",
      },
    ],
    portafolio: [
      { tipo: "video", src: "/videos/comercial-04.mp4", poster: "/images/portfolio/posters/comercial-04.jpg", titulo: "Comercial IA", detalle: "WIN Internet · La Copa Mundial", formato: "16/9" },
      { tipo: "video", src: "/videos/producto-03.mp4", poster: "/images/portfolio/posters/producto-03.jpg", titulo: "Video de producto", formato: "9/16" },
      { tipo: "video", src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", titulo: "Comercial IA", detalle: "Botas, pieza propia", formato: "16/9" },
      { tipo: "video", src: "/videos/comercial-07.mp4", poster: "/images/portfolio/posters/comercial-07.jpg", titulo: "Comercial IA", detalle: "WIN Internet", formato: "16/9" },
      { tipo: "video", src: "/videos/story-01.mp4", poster: "/images/portfolio/posters/story-01.jpg", titulo: "Contenido de marca", formato: "9/16" },
      {
        tipo: "pendiente", medio: "video", formato: "16/9",
        titulo: "Pieza propia de Wellmax",
        detalle: "Un video o foto de producto de Wellmax para su caso. Hoy el caso no tiene pieza propia.",
      },
      { tipo: "video", src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", titulo: "Comercial IA", formato: "16/9" },
    ],
    paquetes: [
      {
        nivel: 1,
        nombre: "Spot",
        para: "El spot de una campaña, dirigido escena por escena y listo para cada canal.",
        incluye: [
          "Idea, guion e imágenes de cada escena",
          "Cada escena creada con IA, con el mismo personaje de principio a fin",
          "Edición, color, diseño sonoro y música",
          "Versiones por formato: TV, YouTube, Meta y vertical",
        ],
      },
      {
        nivel: 2,
        nombre: "Spot + contenido del mes",
        para: "El spot y el contenido que lo sostiene, con la misma línea visual.",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "Contenido mensual: videos, carruseles e imágenes de marca",
          "Calendario de publicaciones del mes, con el objetivo de cada una",
          "Locución y subtítulos en cada pieza",
          "Rondas de revisión antes de cada entrega",
        ],
        recomendado: true,
      },
      {
        nivel: 3,
        nombre: "A medida",
        para: "Campañas completas, personajes recurrentes o material de venta industrial.",
        base: "Sobre el Spot + contenido:",
        incluye: [
          "Varios spots en una misma campaña",
          "Personajes propios que se repiten pieza a pieza",
          "Un video que muestra cómo se usa tu equipo, para tus vendedores",
          "Versiones en inglés para casa matriz o fabricante",
        ],
      },
    ],
    variables: [
      { id: "duracion", label: "Duración del spot", opciones: ["15 s", "30 s", "60 s o más"] },
      { id: "personajes", label: "Personajes", opciones: ["Sin personajes", "Uno", "Varios"] },
      { id: "dialogo", label: "Personajes que hablan en cámara", opciones: ["No", "Sí"] },
      { id: "locucion", label: "Locución", opciones: ["Voz IA", "Locutor profesional"] },
      { id: "musica", label: "Música", opciones: ["De banco", "Original"] },
      { id: "contenido", label: "Contenido mensual", opciones: ["No", "Sí"] },
    ],
    faq: [
      {
        p: "¿Un spot publicitario hecho con IA se puede pasar en televisión?",
        r: "Depende de los requisitos técnicos y de contenido de cada canal. Nosotros te lo entregamos también en formato para TV. Pídele al canal sus requisitos antes de producir.",
      },
      {
        p: "¿La IA no produce videos publicitarios genéricos?",
        r: "Los produce cuando no hay dirección. Por eso no producimos ninguna escena hasta que apruebas el guion y las imágenes, y cada escena se corrige hasta que combina con las demás.",
      },
      {
        p: "¿Cuánto demora producir un spot con IA?",
        r: "Depende de la cantidad de piezas. No hay que esperar rodaje, locación ni actores. La fecha de entrega va por escrito en la propuesta, antes de empezar.",
      },
      {
        p: "¿Qué herramientas de IA usan?",
        r: "Higgsfield, Kling 3.0, Seedance 2.0, Nano Banana Pro, ElevenLabs, HeyGen y Suno para generar, y CapCut Pro y DaVinci Resolve para el acabado.",
      },
      {
        p: "¿Sirve para empresas técnicas o industriales?",
        r: "Sí. Lo que no se puede filmar, como el interior de un equipo o la escala real de una obra, se crea con IA. En los casos reales de esta página tienes un ejemplo del sector de energía.",
      },
    ],
    relacionados: {
      titulo: "Servicios que se combinan con tu spot publicitario",
      texto:
        "El spot rinde más cuando tiene dónde mostrarse, en la pantalla de tu stand durante una feria o en campañas de video con Google Ads.",
      ids: ["eventos-corporativos", "google-ads"],
    },
    pendientes: [
      "La landing /produccion-ia se unifica con esta página con un 301 (decisión D1). Ya está aplicado en esta rama (next.config.ts).",
      "Revisar en Google que \"spot publicitario\" tenga intención comercial y no escolar antes de publicar (doc 07 §0).",
      "Wellmax necesita una pieza propia (video o foto de producto) para su caso.",
      PENDIENTE_PAQUETES,
    ],
  },
  "eventos-corporativos": {
    h1: "Cobertura de eventos corporativos y ferias",
    h1Acento: "con filmación, fotografía y contenido para tus redes",
    tituloSeo: "Cobertura de eventos y ferias, filmación y fotos",
    descripcionSeo:
      "Plan de cobertura, filmación, fotografía y edición de tu evento o feria. Si lo necesitas, sumamos un videojuego o una demostración para tu stand.",
    bajada:
      "Tu evento dura pocos días, pero puede llegar también a quienes no pudieron ir. Nos encargamos de la cobertura de eventos corporativos con un plan estratégico, filmación, fotografía y edición. Publicas videos cortos durante el evento y después recibes las fotos editadas y un video resumen. Somos una agencia de marketing y publicidad con IA, y el mismo equipo puede crear el spot y el videojuego de tu stand. Hemos cubierto ferias como ExpoSolar 2025 y 2026.",
    titulos: {
      video: { h2: "La filmación de tu evento o tu feria, desde el montaje hasta el cierre" },
      oferta: { h2: "Filmación y cobertura de eventos corporativos con videos para publicar durante y después", texto: "Preparamos el plan estratégico, filmamos y fotografiamos desde el montaje y editamos cada pieza para el canal donde la vas a usar." },
      prueba: { h2: "Así cubrimos a Livoltek en ExpoSolar", texto: "Lee el caso y mira la cobertura de otros eventos." },
      decision: { h2: "¿Solo la cobertura o la feria completa?", texto: "Si ya tienes el stand, te basta la cobertura. Si no, coordinamos también a los proveedores." },
    },
    pregunta: "¿Cómo aprovechar tu evento después del último día?",
    cierre: "¿Ya tienes la fecha de tu evento? Asegura también la cobertura audiovisual y el contenido que vas a publicar.",
    lidera: ["roberth"],
    mockup: { tipo: "media", src: "/interactivas/livoltek-stand.mp4", poster: "/interactivas/livoltek-stand-portada.jpg", etiqueta: "Livoltek en ExpoSolar 2026" },
    vsl: { src: "/videos/vsl/vsl-06-eventos-corporativos.mp4", poster: "/images/vsl/vsl-06-eventos-corporativos.jpg", titulo: "Los otros once meses", duracion: "3:34" },
    oferta: "Que tu feria la vea también quien no pudo ir",
    promesa:
      "Fotos y videos editados para tus redes, tu web y tus vendedores.",
    sin: [
      {
        miedo: "Coordinar a cinco proveedores",
        porque: "Ambientación, video, foto, diseño e impresión, cada uno con su agenda.",
        como: "En la Feria completa nosotros los coordinamos y tú tratas con un solo equipo, del montaje a la entrega.",
      },
      {
        miedo: "Quedarte con una carpeta de fotos sin editar",
        porque: "Muchas veces las fotos llegan cuando ya nadie se acuerda del evento.",
        como: "Recibes videos durante la feria y, después, las fotos ya editadas.",
      },
      {
        miedo: "Un stand que pasa desapercibido",
        porque: "En una feria, muchos stands compiten por la misma atención.",
        como: "Si contratas esa parte, el visitante tiene algo que probar, ver o jugar.",
      },
    ],
    velocidad: {
      primera: { cuando: "El mismo día", que: "Filmamos desde el montaje y te entregamos videos cortos editados de cada día de feria." },
      final: { cuando: "Después de la feria", que: "El video resumen y las fotos editadas, para que sigas publicando." },
    },
    destacado: {
      tipo: "comparar",
      label: "Según tu evento",
      titulo: "Qué cubrimos en cada tipo de evento corporativo",
      texto: "Cada evento tiene momentos distintos, y el plan de cobertura se arma alrededor de ellos.",
      columnas: [
        {
          nombre: "Feria",
          cuando: "Varios días de visitas a tu stand",
          puntos: ["Tu stand, desde el montaje hasta el cierre", "Tus productos y la gente que te visita", "Si quieres atraer más visitas, sumamos un videojuego o una demostración"],
        },
        {
          nombre: "Lanzamiento",
          cuando: "Presentación de un producto o una marca",
          puntos: ["La presentación y el producto de cerca", "La reacción de tus invitados", "Videos cortos para publicar ese mismo día"],
        },
        {
          nombre: "Convención",
          cuando: "Encuentro con tu equipo o tus clientes",
          puntos: ["Las charlas y a quienes las dan", "Entrevistas a tus voceros, si las necesitas", "Un video resumen para quien no pudo ir"],
        },
      ],
    },
    tambien: {
      titulo: "¿Qué es un after movie? ¿Y una activación de marca?",
      texto:
        "El after movie es el video corto que resume tu evento. Te sirve para invitar al siguiente, para tu web y para que tus vendedores lo manden a un cliente. La activación de marca es lo que hace que la gente se detenga en tu stand, sea una demostración, una barra o un videojuego. No fabricamos stands; si necesitas uno, lo hace un proveedor y nosotros lo coordinamos.",
    },
    prometemos: [
      "Un solo equipo a cargo, del montaje a la entrega",
      "Qué hace nuestro equipo y qué hace un proveedor, dicho por escrito",
      "Cobertura de cada día de feria",
      "Lo que entra en cada bloque, definido en la propuesta",
    ],
    noPrometemos: {
      pregunta: "¿Hacen todo con equipo propio?",
      respuesta:
        "No siempre, y te lo decimos antes. La cobertura y el contenido son nuestros; parte de la activación (barra, mobiliario, montaje) puede ejecutarla un proveedor especializado que coordinamos nosotros.",
    },
    noEsPara: "Eventos privados sin objetivo comercial ni de comunicación.",
    casos: [
      {
        cliente: "Z-Link",
        sector: "Agua y medición",
        titulo: "Expo Agua 2026",
        texto: "Cobertura de marketing, open bar y circuito de demostración en vivo con dos líneas de medidores.",
        servicios: ["Eventos corporativos y ferias"],
        cifras: ["3 días de feria", "2 videoreels", "2 líneas de demostración (DN15 y DN20)"],
        nuevo: true,
        requiereAutorizacion: true,
      },
      {
        cliente: "Livoltek",
        sector: "Energía solar",
        titulo: "Cobertura de ExpoSolar en 2025 y 2026",
        texto: "Cubrimos su participación en la feria, con entrevistas en el stand. En 2026 volvimos a cubrirla y creamos el videojuego de su stand. Con las tres marcas de Hexing Group llevamos cuatro ferias entre 2025 y 2026.",
        servicios: ["Eventos corporativos y ferias", "Spot publicitario con IA"],
        href: "/casos/livoltek",
        poster: "/images/portfolio/posters/trad-comerciales-02.jpg",
      },
    ],
    portafolio: [
      { tipo: "video", src: "/interactivas/livoltek-stand.mp4", poster: "/interactivas/livoltek-stand.jpg", titulo: "El stand de Livoltek en ExpoSolar 2026", formato: "9/16" },
      { tipo: "video", src: "/videos/livoltek-exposolar-autosolar.mp4", poster: "/images/portfolio/posters/livoltek-exposolar-autosolar.jpg", titulo: "Entrevista a AutoSolar en el stand de Livoltek", formato: "9/16" },
      {
        tipo: "pendiente", medio: "video", formato: "16/9",
        titulo: "After movie de feria",
        detalle: "El evento completo en 60 a 90 segundos, horizontal.",
      },
      { tipo: "video", src: "/videos/trad-coberturas-02.mp4", poster: "/images/portfolio/posters/trad-coberturas-02.jpg", titulo: "Cobertura de evento", formato: "9/16" },
      { tipo: "video", src: "/videos/trad-coberturas-03.mp4", poster: "/images/portfolio/posters/trad-coberturas-03.jpg", titulo: "Cobertura de evento", formato: "9/16" },
      {
        tipo: "pendiente", medio: "foto", formato: "4/5",
        titulo: "Stand con gente",
        detalle: "El stand terminado y con visitantes. De 4 a 6 fotos.",
      },
      {
        tipo: "pendiente", medio: "foto", formato: "1/1",
        titulo: "Activación en vivo",
        detalle: "La demostración o el juego funcionando en el stand.",
      },
      { tipo: "video", src: "/videos/trad-coberturas-05.mp4", poster: "/images/portfolio/posters/trad-coberturas-05.jpg", titulo: "Cobertura de evento", formato: "9/16" },
    ],
    paquetes: [
      {
        nivel: 1,
        nombre: "Cobertura",
        para: "Ya tienes el stand y necesitas la cobertura audiovisual y el contenido listo para publicar.",
        incluye: [
          "Presencia en montaje y desmontaje",
          "Cobertura de cada día de feria en foto y video",
          "Videos cortos editados para tus redes",
          "Video resumen del evento (after movie)",
        ],
      },
      {
        nivel: 2,
        nombre: "Feria completa",
        para: "La cobertura, algo que atraiga gente a tu stand y videos para después.",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "Concepto del stand y de la experiencia del visitante",
          "Activación de marca: barra, demostración en vivo o videojuego",
          "Coordinación de proveedores, con qué ejecuta cada uno por escrito",
          "Videos en vertical y material que tus vendedores pueden seguir usando",
        ],
        recomendado: true,
      },
      {
        nivel: 3,
        nombre: "A medida",
        para: "Varios eventos al año, ferias fuera del país o un videojuego propio.",
        base: "Sobre la Feria completa:",
        incluye: [
          "Calendario anual de ferias y eventos",
          "Ferias internacionales",
          "Videojuego a medida para el stand",
          "Voceros y entrevistas durante el evento",
        ],
      },
    ],
    notaPaquetes: "Cada feria se cotiza según lo que necesites.",
    variables: [
      { id: "dias", label: "Días de evento", opciones: ["1", "2 a 3", "Más de 3"] },
      { id: "bloques", label: "Bloques", multiple: true, opciones: ["Cobertura", "Activación del stand", "Contenido post-evento"] },
      { id: "activacion", label: "Activación", multiple: true, opciones: ["Barra o atención", "Demostración en vivo", "Videojuego"] },
      { id: "tipo", label: "Tipo de evento", opciones: ["Feria", "Lanzamiento", "Convención u otro"] },
    ],
    faq: [
      {
        p: "¿Qué incluye la cobertura de un evento corporativo o una feria?",
        r: "Presencia en el montaje y el desmontaje, cobertura de cada día en fotografía y video, videos cortos editados para tus redes y el video resumen. Si el evento lo pide, sumamos una demostración, un videojuego o una barra en tu stand. Lo que entra en cada caso se define en la propuesta, parte por parte.",
      },
      {
        p: "¿Se encargan también de la activación de marca en el stand?",
        r: "Sí, coordinando a los proveedores. En la propuesta te decimos qué hace nuestro equipo y qué hace un proveedor.",
      },
      {
        p: "¿Pueden hacer un videojuego para nuestro stand?",
        r: "Sí. Los videojuegos a medida tienen su propio servicio y se integran a la cobertura del evento.",
      },
      {
        p: "¿Qué recibo después del evento?",
        r: "El video resumen (after movie), los videos cortos y las fotos, todo editado. La cantidad sale del plan estratégico de tu evento y queda escrita en la propuesta.",
      },
      {
        p: "¿Trabajan eventos corporativos que no son ferias?",
        r: "Sí. Cubrimos lanzamientos, convenciones y activaciones de marca. Para cada uno preparamos un plan estratégico con los objetivos, los momentos clave, los formatos y el uso que tendrá cada pieza.",
      },
    ],
    relacionados: {
      titulo: "Qué más puedes llevar a tu evento corporativo",
      texto:
        "Un videojuego con tu producto le da a la gente una razón para parar en tu stand, y nosotros grabamos lo que pasa ahí. Un spot con IA te sirve para la pantalla del stand y para invitar al evento.",
      ids: ["videojuegos-a-medida", "spot-publicitario-ia"],
    },
    pendientes: [
      "Julio dejó el hueco \"inserte lo que incluye el paquete\": los 3 bloques salen del acuerdo con Z-Link y hay que validarlos con Roberth.",
      "Plazos de entrega del contenido post-evento (el texto no promete días).",
      "Confirmar qué hace el equipo propio y qué un proveedor, para no prometer lo que no se ejecuta internamente.",
      "No publicar el dato \"capacitaciones con ANDET\" del Excel de Z-Link: no está confirmado que sea una sigla real.",
      "Caso Z-Link: autorizado, falta que apruebe el texto final. Solo se muestra en revisión hasta entonces.",
      PENDIENTE_PAQUETES,
    ],
  },
};

// Los ocho servicios, en una sola plantilla.
export const DETALLE: Record<string, DetalleServicio> = { ...PROPIOS, ...RESTO };
