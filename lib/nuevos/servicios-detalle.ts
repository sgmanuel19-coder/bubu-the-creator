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
  velocidad: { primera: { cuando: string; que: string }; final: { cuando: string; que: string } };
  destacado?: Destacado;
  // Párrafo que responde a las búsquedas cercanas al servicio.
  tambien?: { titulo: string; texto: string };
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

export const DETALLE: Record<string, DetalleServicio> = {
  // ════════════════════════════════════════════════════════════
  // 01 · GOOGLE ADS
  // ════════════════════════════════════════════════════════════
  "posicionamiento-seo": {
    borrador: true,
    h1: "Consultor y agencia SEO:",
    h1Acento: "posicionamiento en Google para empresas",
    tituloSeo: "Consultor y agencia SEO en Lima para empresas",
    descripcionSeo:
      "Revisamos tu web, elegimos las búsquedas que hace tu cliente antes de comprar y le asignamos una página a cada una. Cada mes ves cuáles suben.",
    bajada:
      "Averiguamos qué escribe tu cliente en Google antes de comprar, corregimos lo que frena a tu web y hacemos las páginas que faltan para responderle. Cada mes te decimos qué búsquedas subieron y cuántas personas te contactaron desde Google.",
    titulos: {
      video: { h2: "Cómo trabajamos el posicionamiento SEO de tu web" },
      oferta: { h2: "Servicios SEO: qué hacemos cada mes por tu web", texto: "Revisamos tu web, elegimos las búsquedas que te convienen y le damos una página a cada una." },
      prueba: { h2: "Posicionamiento SEO: un caso con datos de Google", texto: "Mira cómo le fue en Google a la web de ANDET Solar en sus primeras ocho semanas." },
      decision: { h2: "Tres formas de contratar el servicio SEO", texto: "Empieza por el diagnóstico o pasa directo al trabajo de cada mes." },
    },
    pregunta: "¿Por qué tu empresa no aparece en Google cuando te buscan?",
    cierre: "¿Tu competencia aparece en Google y tú no?",
    marcas: [
      { rotulo: "También hicimos videos y ferias para", marcas: [
        { name: "Livoltek", src: "/images/clientes/livoltek.svg", ratio: 5.88 },
        { name: "Hexing Group", src: "/images/clientes/hexing.png", ratio: 5.51 },
      ] },
      { rotulo: "Roberth lleva tu SEO y, fuera de Resuelto, trabaja en Google Ads en", marcas: [{ name: "Havas" }] },
    ],
    lidera: ["roberth"],
    mockup: { tipo: "seo" },
    vsl: { src: "/videos/vsl/vsl-02-posicionamiento-seo.mp4", poster: "/images/vsl/vsl-02-posicionamiento-seo.jpg", titulo: "El libro sin portada", duracion: "3:00" },
    oferta: "Posicionamiento para conseguir clientes, no solo visitas",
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
        miedo: "Rehacer la web sin necesidad",
        porque: "Botar una web que funciona cuesta más de lo que arregla.",
        como: "El diagnóstico te dice qué se corrige y qué de verdad hay que rehacer.",
      },
    ],
    velocidad: {
      primera: { cuando: "Mes 1", que: "Tu web corregida y la lista de búsquedas, con la página que responde a cada una." },
      final: { cuando: "Mes 3 a 6", que: "Recibes más visitas desde Google sin pagar anuncios. La web de ANDET Solar, que era nueva, ya subía en su segundo mes: de 48 a 70 clics. El ritmo de la tuya depende de tu competencia." },
    },
    destacado: {
      tipo: "comparar",
      label: "SEO o anuncios",
      titulo: "¿SEO o Google Ads? Qué le conviene a tu empresa",
      texto: "No compiten: hacen trabajos distintos en tiempos distintos.",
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
      nota: "Puedes usar los dos: los anuncios te traen consultas mientras el SEO empieza a dar resultado.",
    },
    tambien: {
      titulo: "¿Consultor SEO o agencia SEO?",
      texto:
        "Un consultor SEO te dice qué corregir. Una agencia SEO, además, lo hace. Aquí puedes contratar cualquiera de las dos cosas: el diagnóstico, si tu equipo puede escribir las páginas y tocar la web, o el trabajo de cada mes, si no tienes quién lo haga. En los dos casos hablas con Roberth Reyes, uno de los tres socios, aquí en Lima.",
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
        "No. Nadie controla el algoritmo de Google, y quien te asegura el primer lugar no te está diciendo la verdad. Lo que sí prometemos es el trabajo técnico y de contenido, medido mes a mes con los datos del propio Google.",
    },
    noEsPara: "Quien necesita consultas este mes y no puede esperar: para eso, Google Ads.",
    casos: [
      {
        cliente: "ANDET Solar",
        sector: "Equipos solares / B2B",
        titulo: "Más visitas desde Google sin pagar anuncios",
        texto: "Escribimos páginas para sus equipos, y una guía y artículos que explican las tarifas de luz, que es parte de lo que la gente busca.",
        servicios: ["Diseño de páginas web", "Posicionamiento SEO"],
        cifras: ["De 48 a 70 clics desde Google, de sus primeros 28 días a los 28 siguientes", "15 clics a WhatsApp o formularios enviados en 28 días, 10 de ellos desde Google", "Llegó a 70 con los anuncios de Google apagados. Datos de Google Search Console y Analytics"],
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
          "Plan priorizado: qué se corrige y en qué orden",
          "Reunión de lectura del diagnóstico",
        ],
      },
      {
        nivel: 2,
        nombre: "Posicionamiento mensual",
        para: "El diagnóstico ejecutado y trabajado mes a mes.",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "Correcciones técnicas: velocidad, estructura, títulos y datos estructurados",
          "Páginas o contenidos que falten para cada búsqueda",
          "Medición de visitas que terminan en contacto",
          "Cada mes, qué búsquedas subieron, con los datos de Google",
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
        r: "En una web nueva o que casi no sale en Google, el SEO suele tardar de tres a seis meses en notarse. Depende de tu competencia y del estado de tu web. Si no puedes esperar, Google Ads puede mostrarte apenas Google aprueba la campaña, mientras el SEO crece.",
      },
      {
        p: "¿Una agencia SEO me puede asegurar el primer lugar en Google?",
        r: "No. Nadie controla el algoritmo de Google. Lo que sí podemos asegurar es el trabajo técnico y de contenido, y medirlo cada mes.",
      },
      {
        p: "¿Qué diferencia hay entre SEO y Google Ads?",
        r: "Google Ads puede mostrarte apenas Google aprueba la campaña y pagas cada clic. El SEO tarda meses, pero las visitas que gana llegan sin pagar cada una. La mayoría de empresas usa las dos.",
      },
      {
        p: "¿Necesito una web nueva para hacer SEO?",
        r: "No necesariamente. El diagnóstico dice si tu web actual se puede corregir o si conviene rehacerla, y por qué.",
      },
      {
        p: "¿Cómo sé si el SEO está funcionando?",
        r: "Cada mes ves en Search Console y Analytics qué búsquedas suben, cuántas visitas llegan desde Google y cuántas terminan en un contacto.",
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
    h1: "Diseño de páginas web",
    h1Acento: "para empresas",
    tituloSeo: "Diseño web en Lima: páginas web para empresas",
    descripcionSeo:
      "Hacemos la página de tu campaña o la web completa de tu empresa: textos, diseño y desarrollo. Tu cliente entiende qué vendes y tú ves cuántos te escriben.",
    bajada:
      "Tu cliente entra, entiende qué vendes y sabe cómo escribirte. Hacemos la página de tu campaña o la web completa de tu empresa, con los textos, el diseño y la programación. Después de publicarla, ves cuántas personas te contactan desde ahí.",
    titulos: {
      video: { h2: "Cómo diseñamos tu página web" },
      oferta: { h2: "Páginas web para empresas: qué hacemos y qué recibes", texto: "Escribimos, diseñamos y programamos tu web. Antes de empezar recibes las fechas de cada entrega." },
      prueba: { h2: "Diseño de páginas web: un caso y siete diseños", texto: "Mira la web de ANDET Solar con sus resultados, siete diseños de otros rubros y esta misma web." },
      decision: { h2: "Landing page, web corporativa o a medida", texto: "Elige la que se parece a lo que necesitas y ajústala." },
    },
    pregunta: "¿Por qué tu página web no te trae clientes?",
    cierre: "¿Tu web existe y nadie te escribe?",
    lidera: ["julio"],
    mockup: { tipo: "web" },
    vsl: { src: "/videos/vsl/vsl-03-diseno-paginas-web.mp4", poster: "/images/vsl/vsl-03-diseno-paginas-web.jpg", titulo: "La puerta pintada", duracion: "2:52" },
    oferta: "Una página web hecha para que te escriban",
    promesa:
      "Que quien busca lo que ofreces te encuentre, entienda en segundos qué haces y te escriba. Y que tú veas cuántos lo hacen.",
    sin: [
      {
        miedo: "Pagar por una web de adorno",
        porque: "Si nadie te contacta desde tu web, es un gasto que nadie mide.",
        como: "Medimos cuántas personas te contactan, no solo si se ve bien.",
      },
      {
        miedo: "Rehacer la web para salir en Google",
        porque: "Cuando eso se deja para el final, toca rehacer partes que ya pagaste.",
        como: "Antes de diseñar, decidimos qué página responde a cada búsqueda de tu cliente.",
      },
      {
        miedo: "Un proyecto sin fecha de entrega",
        porque: "Los proyectos web sin cronograma se estiran meses.",
        como: "Antes de empezar recibes el cronograma por fechas.",
      },
    ],
    velocidad: {
      primera: { cuando: "Semana 1", que: "La lista de páginas aprobada: qué dirá cada una y a qué búsqueda responde." },
      final: { cuando: "En la fecha acordada", que: "La web publicada, con la medición de contactos activa desde el primer día." },
    },
    destacado: {
      tipo: "comparar",
      label: "Tipos de página web",
      titulo: "¿Landing, web corporativa o tienda virtual? Qué página web necesita tu empresa",
      texto: "Depende de dónde viene tu cliente y de cómo compra. Estas son las tres opciones y cuándo conviene cada una.",
      columnas: [
        {
          nombre: "Landing page",
          cuando: "Una campaña o un servicio",
          puntos: ["Una sola página con un solo objetivo", "Ideal para recibir tráfico de anuncios", "Se publica más rápido"],
        },
        {
          nombre: "Web corporativa",
          cuando: "Tu empresa completa",
          puntos: ["Servicios, casos, equipo y contacto", "Una página por servicio para posicionar", "La base de tu presencia en Google"],
        },
        {
          nombre: "Tienda virtual",
          cuando: "Vender productos en línea",
          puntos: ["Una ficha por producto", "Pago en línea o cotización por WhatsApp", "Cada pedido medido"],
        },
      ],
    },
    tambien: {
      titulo: "Creación y desarrollo de páginas web: ¿quién escribe, quién diseña y quién programa?",
      texto:
        "En Resuelto lo hace un mismo equipo, desde Lima, y tú no tienes que coordinar a tres personas. Hacemos el diseño y desarrollo web de una landing page para tu campaña o el diseño web corporativo completo. Si ya hablaste con otra agencia o empresa de diseño web, trae su propuesta: comparamos qué incluye cada una.",
    },
    prometemos: [
      "El cronograma por fechas antes de empezar",
      "La base para Google lista al publicar: estructura, títulos y velocidad",
      "La medición de contactos configurada antes de publicar",
      "La puntuación de velocidad medida en cada entrega",
    ],
    noPrometemos: {
      pregunta: "¿Una web nueva te asegura salir primero en Google?",
      respuesta:
        "No. Dejamos resuelto lo técnico desde el desarrollo, pero salir bien posicionado depende además de tu competencia y de tu contenido, y suele tardar meses. Por eso puedes sumar Google Ads para captar consultas desde las primeras semanas.",
    },
    noEsPara: "Quien necesita una web solo para tenerla, sin intención de que traiga clientes.",
    casos: [
      {
        cliente: "ANDET Solar",
        sector: "Equipos solares / B2B",
        titulo: "Una web de más de 50 páginas para vender equipos solares",
        texto: "Catálogo de 29 equipos, calculadora solar y un formulario para pedir la cotización.",
        servicios: ["Diseño de páginas web", "Posicionamiento SEO"],
        cifras: ["De 48 a 70 clics desde Google, de sus primeros 28 días a los 28 siguientes", "15 clics a WhatsApp o formularios enviados en 28 días, 10 de ellos desde Google", "Llegó a 70 con los anuncios de Google apagados. Datos de Google Search Console y Analytics"],
        href: "/casos/andet-solar",
        poster: "/images/casos/andet-solar.jpg",
      },
    ],
    pruebaPublica: {
      texto: "También puedes ver siete diseños nuestros, de una ferretería a una pastelería, y esta web, que también hicimos nosotros.",
      href: "/casos?portafolio=web",
      cta: "Ver los siete diseños",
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
        nombre: "Landing page",
        para: "Una página para una campaña o un servicio, lista para recibir anuncios.",
        precio: "desde USD 350",
        incluye: [
          "Una página con un solo objetivo",
          "Textos orientados a conversión",
          "Contacto por WhatsApp y formulario",
          "Lista para salir en Google y con medición de contactos",
        ],
      },
      {
        nivel: 2,
        nombre: "Web corporativa",
        para: "Tu empresa completa, con una página por servicio lista para posicionar.",
        precio: "desde USD 1,200",
        base: "Todo lo del Nivel 1, más:",
        incluye: [
          "Qué páginas hacen falta y qué búsqueda responde cada una",
          "Servicios, casos, equipo y contacto",
          "Una página por servicio preparada para su búsqueda",
          "Ajustes con datos reales después de publicar",
        ],
        recomendado: true,
      },
      {
        nivel: 3,
        nombre: "A medida",
        para: "Web y tienda en un mismo sitio, varios idiomas o integraciones.",
        base: "Sobre la Web corporativa:",
        incluye: [
          "Tienda virtual o catálogo dentro del mismo sitio",
          "Sitio en más de un idioma",
          "Integración con CRM, reservas o sistemas propios",
          "Varias marcas o sitios",
        ],
      },
    ],
    variables: [
      { id: "tipo", label: "Tipo de sitio", opciones: ["Landing", "Web corporativa"] },
      { id: "secciones", label: "Secciones", opciones: ["Hasta 5", "6 a 10", "Más de 10"] },
      { id: "contenido", label: "Contenido", multiple: true, opciones: ["Ya lo tengo", "Necesito redacción", "Necesito fotos o video"] },
      { id: "integraciones", label: "Integraciones", multiple: true, opciones: ["CRM", "Reservas", "WhatsApp Business"] },
      { id: "idioma", label: "Idiomas", opciones: ["Español", "Español + inglés"] },
    ],
    faq: [
      {
        p: "¿Mi página web va a salir en Google?",
        r: "Dejamos resuelta desde el desarrollo la parte técnica: velocidad, estructura, títulos y datos para Google. Salir bien posicionado depende además de tu competencia y de tu contenido, y suele tardar meses. Por eso puedes sumar campañas de Google Ads para captar consultas desde las primeras semanas.",
      },
      {
        p: "¿Cuánto demora el diseño de una página web?",
        r: "Depende del tipo de sitio y de cuánto contenido haya que producir. Antes de empezar recibes un cronograma con las fechas de cada etapa.",
      },
      {
        p: "¿Qué diferencia hay entre una landing page y una web corporativa?",
        r: "Una landing es una sola página con un solo objetivo, ideal para una campaña. Una web corporativa presenta tu empresa completa, con una página por servicio que puede posicionarse en Google.",
      },
      {
        p: "¿También hacen tiendas virtuales?",
        r: "Sí. Tienen su propio servicio, con fichas de producto, pago en línea o cotización por WhatsApp.",
      },
      {
        p: "¿Con qué tecnología hacen las páginas web?",
        r: "Con Next.js, la misma tecnología de esta web, pensada para que cargue rápido. Las visitas y los contactos se miden con Google Analytics.",
      },
    ],
    relacionados: {
      titulo: "Servicios que hacen rendir tu página web",
      texto:
        "Una web sin tráfico es un local sin vitrina a la calle. Google Ads puede mostrarte apenas Google aprueba la campaña y el posicionamiento SEO suma visitas sin pagar cada clic.",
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
    h1: "Productora audiovisual:",
    h1Acento: "spots publicitarios y videos con inteligencia artificial",
    tituloSeo: "Productora audiovisual en Lima: spots y videos con IA",
    descripcionSeo:
      "Spots y videos con inteligencia artificial, sin set ni rodaje. Apruebas el guion y las escenas antes de producir. Mira lo que hicimos para WIN y Wellmax.",
    bajada:
      "Hacemos el spot de tu marca con inteligencia artificial, sin set ni rodaje. Así hicimos el comercial de WIN para el Mundial. Primero apruebas el guion y las imágenes de cada escena, y recién ahí producimos. Lo recibes en los formatos de TV y redes, en la fecha que va por escrito en tu propuesta.",
    titulos: {
      video: { h2: "Cómo hacemos un spot publicitario con IA" },
      oferta: { h2: "Producción de spots publicitarios, de la idea al video final", texto: "Escribimos el guion, creamos las escenas, ponemos el sonido y te entregamos el video en cada formato." },
      prueba: { h2: "Spots y videos publicitarios: casos y piezas", texto: "Lee qué hicimos para WIN, Livoltek y Wellmax, y mira las piezas." },
      decision: { h2: "Solo el spot, spot con contenido del mes o a medida", texto: "Elige un punto de partida y ajústalo." },
    },
    pregunta: "¿Y si tu spot publicitario no te gusta cuando ya está grabado?",
    cierre: "¿Vendes lo mismo que tu competencia y no se nota la diferencia?",
    lidera: ["manuel", "julio"],
    mockup: {
      tipo: "reel",
      piezas: [
        { src: "/videos/comercial-12.mp4", poster: "/images/portfolio/posters/comercial-12.jpg", etiqueta: "WIN Internet" },
        { src: "/videos/comercial-13.mp4", poster: "/images/portfolio/posters/comercial-13.jpg", etiqueta: "Proyecto propio" },
        { src: "/videos/comercial-14.mp4", poster: "/images/portfolio/posters/comercial-14.jpg", etiqueta: "Proyecto propio" },
        { src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", etiqueta: "Proyecto propio" },
        { src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", etiqueta: "Acceso Smart Perú" },
      ],
    },
    vsl: { src: "/videos/vsl/vsl-05-spot-publicitario-ia.mp4", poster: "/images/vsl/vsl-05-spot-publicitario-ia.jpg", titulo: "El set vacío", duracion: "4:16" },
    oferta: "Un spot que apruebas antes de producirlo",
    promesa:
      "Un comercial con tu producto y tu historia, con la fecha de entrega por escrito desde la propuesta. Si también necesitas publicaciones para el mes, salen con el mismo estilo.",
    sin: [
      {
        miedo: "Pagar un rodaje completo",
        porque: "Actores, locación y equipo se pagan antes de ver una sola toma.",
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
        "Con la misma forma de trabajar hacemos el video corporativo que abre tus reuniones, el video institucional que cuenta qué hace tu empresa y el video publicitario con IA de una campaña. La publicidad con IA para empresas nos gusta sobre todo cuando hay algo que una cámara no puede mostrar: el interior de un equipo o la escala de una obra. Si buscas una agencia audiovisual que escriba el guion y también haga el video, somos esa: lo escribimos nosotros y tú lo apruebas antes de producir.",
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
        "No. Lo que define si se nota o no que es IA es la dirección. Sin un guion y sin criterio de color y sonido, la IA produce clips genéricos. Esa parte no la automatizamos.",
    },
    noEsPara: "Quien busca solo volumen de publicaciones para redes, sin una idea detrás.",
    casos: [
      {
        cliente: "WIN Internet",
        sector: "Telecomunicaciones",
        titulo: "Más de tres años de comunicación digital",
        texto: "Su contenido de cada mes en TikTok y su comercial con IA para el Mundial, con Fibrín, el personaje de la marca.",
        servicios: ["Contenido mensual", "Spot publicitario con IA"],
        cifras: ["+2.5M vistas al año en TikTok, sin pauta", "+99 piezas publicadas", "+3 años de trabajo"],
        href: "/casos/win-internet",
        poster: "/images/portfolio/posters/comercial-04.jpg",
      },
      {
        cliente: "Livoltek",
        sector: "Energía solar / B2B",
        titulo: "Video y cobertura de su participación en ExpoSolar 2025",
        texto: "Con IA para explicar lo técnico: cómo encajan inversor, batería y medidor en un mismo sistema.",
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
      { tipo: "video", src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", titulo: "Comercial IA", detalle: "Industrial · lo que no se puede filmar", formato: "16/9" },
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
        para: "No es un video suelto: es el spot de una campaña, dirigido escena por escena y listo para cada canal.",
        precio: "desde USD 1,500",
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
          "Grilla del mes con objetivo por pieza",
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
          "Caso de aplicación técnico para venta industrial",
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
        r: "Los produce cuando no hay dirección. Por eso nada se genera hasta que apruebas el guion y las imágenes, y cada escena se corrige hasta que combina con las demás.",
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
        r: "Sí, y ahí es donde más rinde: lo que no se puede filmar (el interior de un equipo, un corte técnico, la escala real de una obra) se genera. Livoltek es un caso.",
      },
    ],
    relacionados: {
      titulo: "Servicios que se combinan con tu spot publicitario",
      texto:
        "El spot rinde más cuando tiene dónde mostrarse: en la pantalla de tu stand durante una feria o en campañas de video con Google Ads.",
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
    h1: "Cobertura de eventos corporativos y ferias:",
    h1Acento: "fotos y videos, del montaje al cierre",
    tituloSeo: "Cobertura de eventos y ferias en Lima: fotos y videos",
    descripcionSeo:
      "Fotos y videos de tu evento o feria, desde el montaje hasta el cierre, editados para tus redes. Si lo necesitas, también ponemos un juego o una demostración en tu stand.",
    bajada:
      "Termina tu feria y tú sigues publicando. Durante la feria te entregamos videos cortos para tus redes y después, las fotos editadas y un video resumen. Así cubrimos la participación de Livoltek en ExpoSolar 2025. Si quieres que más gente se acerque a tu stand, también armamos una demostración, un juego o una barra.",
    titulos: {
      video: { h2: "Cómo cubrimos tu evento o tu feria" },
      oferta: { h2: "Filmación y fotografía de eventos: qué hacemos antes, durante y después", texto: "Grabamos el montaje y cada día de feria, y después editamos lo que vas a publicar." },
      prueba: { h2: "Cobertura de ferias: un caso y piezas", texto: "Mira el caso de Livoltek en ExpoSolar y videos de otras coberturas." },
      decision: { h2: "Solo cobertura, feria completa o a medida", texto: "Elige según lo que ya tienes resuelto." },
    },
    pregunta: "¿Qué te queda cuando termina la feria?",
    cierre: "¿Tienes una feria o un evento corporativo en agenda?",
    lidera: ["roberth"],
    mockup: { tipo: "media", src: "/videos/trad-coberturas-02.mp4", poster: "/images/portfolio/posters/trad-coberturas-02.jpg", etiqueta: "Cobertura de evento" },
    vsl: { src: "/videos/vsl/vsl-06-eventos-corporativos.mp4", poster: "/images/vsl/vsl-06-eventos-corporativos.jpg", titulo: "Los otros once meses", duracion: "3:34" },
    oferta: "Que tu feria la vea también quien no pudo ir",
    promesa:
      "Fotos y videos para seguir publicando cuando la feria ya terminó, sin que tengas que coordinar a cinco proveedores.",
    sin: [
      {
        miedo: "Coordinar a cinco proveedores",
        porque: "Ambientación, video, foto, diseño e impresión, cada uno con su agenda.",
        como: "Hablas con una sola persona, del montaje a la entrega.",
      },
      {
        miedo: "Quedarte con una carpeta de fotos sin editar",
        porque: "Muchas veces las fotos llegan cuando ya nadie se acuerda del evento.",
        como: "Recibes videos durante la feria y, después, las fotos ya editadas.",
      },
      {
        miedo: "Un stand que pasa desapercibido",
        porque: "Un logo en la pared no detiene a nadie.",
        como: "Si contratas esa parte, el visitante tiene algo que probar, ver o jugar.",
      },
    ],
    velocidad: {
      primera: { cuando: "El mismo día", que: "Vamos desde el montaje y sacamos videos cortos de cada día de feria." },
      final: { cuando: "Después de la feria", que: "El video resumen y las fotos editadas, para que sigas publicando." },
    },
    destacado: {
      tipo: "comparar",
      label: "Tu paquete",
      titulo: "Qué puedes contratar para tu feria",
      texto: "Puedes tomar los tres o solo uno. En la propuesta te decimos qué hacemos nosotros y qué hace un proveedor.",
      columnas: [
        {
          nombre: "Cobertura del evento",
          cuando: "Para mostrar tu feria",
          puntos: ["Presencia en montaje y desmontaje", "Cobertura de cada día de feria", "Fotografía del evento y del stand", "Videos cortos editados para tus redes"],
        },
        {
          nombre: "Activación de marca, para que paren en tu stand",
          cuando: "Para atraer visitas",
          puntos: ["Barra o atención al visitante, con horario definido", "Demostración en vivo de tu producto", "Juego interactivo para el stand"],
        },
        {
          nombre: "Contenido para después",
          cuando: "Para seguir publicando",
          puntos: ["Video resumen del evento (after movie)", "Videos en vertical para tus redes", "Videos y fotos que tus vendedores pueden seguir usando"],
        },
      ],
    },
    tambien: {
      titulo: "¿Qué es un after movie? ¿Y una activación de marca?",
      texto:
        "El after movie es el video corto que resume tu evento. Te sirve para invitar al siguiente, para tu web y para que tus vendedores lo manden a un cliente. La activación de marca es lo que hace que la gente se detenga en tu stand: una demostración, una barra o un juego. No fabricamos stands; si necesitas uno, lo hace un proveedor y nosotros lo coordinamos.",
    },
    prometemos: [
      "Una sola persona a cargo, del montaje a la entrega",
      "Qué ejecuta nuestro equipo y qué un proveedor, dicho por escrito",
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
        sector: "Energía solar / B2B",
        titulo: "ExpoSolar 2025",
        texto: "Video y cobertura de su participación, con IA para explicar lo técnico.",
        servicios: ["Eventos corporativos y ferias", "Spot publicitario con IA"],
        href: "/casos/livoltek",
        poster: "/images/portfolio/posters/trad-comerciales-02.jpg",
      },
    ],
    portafolio: [
      { tipo: "video", src: "/videos/trad-coberturas-01.mp4", poster: "/images/portfolio/posters/trad-coberturas-01.jpg", titulo: "Cobertura de evento", formato: "9/16" },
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
        para: "Ya tienes el stand armado. Falta que se vea y que quede en contenido.",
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
          "Activación de marca: barra, demostración en vivo o juego",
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
    notaPaquetes: "Las tres partes se arman a la medida de tu feria. Cada propuesta dice qué ejecuta nuestro equipo y qué un proveedor especializado.",
    variables: [
      { id: "dias", label: "Días de evento", opciones: ["1", "2 a 3", "Más de 3"] },
      { id: "bloques", label: "Bloques", multiple: true, opciones: ["Cobertura", "Activación del stand", "Contenido post-evento"] },
      { id: "activacion", label: "Activación", multiple: true, opciones: ["Barra o atención", "Demostración en vivo", "Juego interactivo"] },
      { id: "tipo", label: "Tipo de evento", opciones: ["Feria", "Lanzamiento", "Convención u otro"] },
    ],
    faq: [
      {
        p: "¿Qué incluye la cobertura de un evento corporativo o una feria?",
        r: "Presencia en el montaje y el desmontaje, cobertura de cada día en fotografía y video, y videos cortos editados para tus redes. Si el evento lo pide, sumamos una demostración, un juego o una barra en tu stand, y el video resumen. Lo que entra en cada caso se define en la propuesta, parte por parte.",
      },
      {
        p: "¿Se encargan también de la activación de marca en el stand?",
        r: "Sí, coordinando a los proveedores. En la propuesta te decimos qué ejecuta nuestro equipo y qué un proveedor especializado.",
      },
      {
        p: "¿Pueden hacer un juego para nuestro stand?",
        r: "Sí. Los videojuegos a medida tienen su propio servicio y se integran a la cobertura del evento.",
      },
      {
        p: "¿Qué recibo después del evento?",
        r: "El video resumen (after movie), los videos cortos y las fotos, todo editado. La cantidad depende de tu evento y de lo que necesites: la definimos contigo y queda escrita en la cotización.",
      },
      {
        p: "¿Trabajan eventos corporativos que no son ferias?",
        r: "Sí: lanzamientos, convenciones y activaciones de marca, con la misma lógica de cobertura y contenido.",
      },
    ],
    relacionados: {
      titulo: "Servicios que se suman a tu evento corporativo",
      texto:
        "Un videojuego a medida le da al visitante una razón para detenerse en tu stand, y un spot publicitario con IA convierte el material del evento en piezas para tus redes y tu equipo comercial.",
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
