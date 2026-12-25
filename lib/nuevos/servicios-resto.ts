// Google Ads, Tienda virtual, Videojuegos y Capacitación en la misma plantilla
// que los otros cuatro servicios. Parten de la ficha base y cambian lo que el
// cliente lee primero. Sin caso publicado se dice tal cual y se enlaza lo que
// sí se puede ver hoy.
//
// Búsquedas (Planificador de Google, Perú, dic-2025 a nov-2026):
//   agencia de google ads 110 · diseño de tiendas virtuales 480
//   juegos para eventos corporativos 20 · capacitación en ia para empresas 10
import { DETALLE as BASE } from "@/lib/servicios-detalle";
import type { DetalleServicio } from "@/lib/nuevos/servicios-detalle";

// Frases de la ficha base que no pasaron la auditoría del 24-dic-2026.
const CAMBIOS_BASE: [string, string][] = [
  ["Venta B2B con condiciones por cliente", "Venta a empresas, con condiciones por cliente"],
  ["Capacitación gamificada", "Capacitación con puntaje"],
  ["Un prototipo jugable de la mecánica", "Una primera versión que ya se juega"],
  ["es un gasto, no una inversión", "se paga completo y se usa un par de días"],
  [", no un juego genérico con tu logo", ""],
];
const limpia = (x: unknown): unknown =>
  typeof x === "string"
    ? CAMBIOS_BASE.reduce((t, [a, b]) => t.replace(a, b), x)
    : Array.isArray(x)
      ? x.map(limpia)
      : x && typeof x === "object"
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, limpia(v)]))
        : x;

const base = (id: string) => limpia(BASE[id]) as DetalleServicio;

const VIDEOJUEGO: [string, string][] = [
  ["Un juego en pantalla táctil", "Un videojuego en pantalla táctil"],
  ["Un juego para una sola feria", "Un videojuego para una sola feria"],
  ["el mismo juego", "el mismo videojuego"],
  ["El juego listo", "El videojuego listo"],
  ["¿Todo juego a medida", "¿Todo videojuego a medida"],
  ["el juego se diseña", "el videojuego se diseña"],
  ["Quien busca un juego", "Quien busca un videojuego"],
  ["Es un juego o una dinámica hecha", "Es un videojuego o una dinámica hecha"],
  ["me entrega el juego", "me entrega el videojuego"],
  ["Si el juego debe", "Si el videojuego debe"],
  ["hace el juego", "hace el videojuego"],
  ["lleva el juego", "lleva el videojuego"],
  ["si el juego es", "si el videojuego es"],
  ["Juego de uno", "Videojuego de uno"],
];
CAMBIOS_BASE.push(...VIDEOJUEGO);

export const RESTO: Record<string, DetalleServicio> = {
  "google-ads": {
    ...base("google-ads"),
    pregunta: "¿Cómo saber qué anuncios te traen consultas?",
    cierre: "Tu próximo cliente ya está en Google, en Instagram o en TikTok. Hagamos que te encuentre y midamos juntos el resultado.",
    h1: "Agencia de Google Ads, Meta Ads y TikTok Ads",
    h1Acento: "con estrategia y reportes que entiendes",
    tituloSeo: "Agencia de Google Ads, Meta Ads y TikTok Ads | RESUELTO",
    descripcionSeo:
      "Campañas en Google, Meta y TikTok con estrategia, optimización y reportes explicados. Sabes qué campaña trae consultas y qué conviene mejorar.",
    bajada:
      "Somos una agencia de marketing y publicidad con IA y manejamos tus campañas en Google Ads, Meta Ads y TikTok Ads. Elegimos la plataforma según tu rubro y cómo compra tu cliente, definimos la estrategia, creamos los anuncios y optimizamos la inversión. Cada mes traducimos los datos a un reporte que entiendes, con lo que funcionó y lo que vamos a mejorar.",
    titulos: {
      video: { h2: "¿A dónde se va lo que pagas en Google? Míralo en este video" },
      oferta: { h2: "Gestión de campañas en Google Ads, Meta Ads y TikTok Ads que lleva tu inversión hacia lo que trae consultas", texto: "Si vendes a otras empresas solemos empezar por Google, donde tu cliente ya busca lo que ofreces. Meta y TikTok suman alcance y dan a conocer tu marca. Cada ajuste se decide con los datos de tu empresa." },
      prueba: { h2: "Así medimos tus campañas, del clic a la consulta", texto: "Unimos lo que inviertes con los mensajes, las llamadas y los formularios que recibes. Un ejemplo son las campañas de Livoltek en Meta Ads para Perú y Colombia. Entre enero y abril de 2026, cada conversación por mensaje costó S/ 2.47 en promedio." },
      decision: { h2: "Una sola campaña o la gestión completa de tus anuncios", texto: "En los tres paquetes, la inversión en anuncios se la pagas directo a cada plataforma." },
    },
    oferta: "Una inversión en anuncios que se entiende y se mejora",
    promesa: "Sabes qué campañas traen consultas y cuánto cuesta en promedio cada una. Con esa lectura decidimos juntos dónde invertir más y qué cambiar.",
    sin: [
      { miedo: "Pagar clics sin saber qué trajeron", porque: "Sin medir las consultas es difícil saber qué anuncio merece más inversión.", como: "Antes de gastar configuramos qué cuenta como consulta y acordamos la meta contigo." },
      { miedo: "Perder tu cuenta si cambias de agencia", porque: "Pasa cuando los anuncios corren desde la cuenta de la agencia.", como: "Las cuentas son de tu empresa y pagas directo a cada plataforma. Si te vas, te quedas con todo el historial." },
      { miedo: "Recibir un reporte que no se entiende", porque: "Una lista de clics e impresiones no dice qué hacer.", como: "Cada mes recibes un reporte con los resultados, los cambios que hicimos y los próximos pasos, y te explicamos qué significa cada dato." },
    ],
    destacado: {
      tipo: "panel",
      label: "Tu cuenta, a la vista",
      titulo: "Qué puedes revisar en tus cuentas de anuncios cuando quieras",
      texto: "Entras con tu usuario y ves lo mismo que nosotros. No tienes que pedir un reporte.",
      items: [
        "Cuánto se ha gastado y en qué campaña",
        "Cuántos clics a WhatsApp, llamadas y formularios hubo, y cuánto costó en promedio cada uno",
        "Qué buscó la gente en Google antes de tocar tu anuncio",
        "Qué anuncios están activos y qué cambios hicimos",
      ],
    },
    prometemos: [
      "Una meta medible, firmada antes de empezar",
      "Los clics a WhatsApp, las llamadas y los formularios de cada campaña, con su costo",
      "Revisión diaria las dos primeras semanas",
      "Una reunión para evaluar la meta, en la fecha acordada",
    ],
    pruebaPublica: {
      texto: "Cada mes analizamos qué plataformas, qué búsquedas y qué anuncios trajeron consultas. Te lo presentamos en un reporte sencillo y te explicamos qué significa cada dato y qué haremos con él.",
      href: "/casos?portafolio=web",
      cta: "Ver las páginas web que hicimos",
    },
    paquetes: [
      { ...base("google-ads").paquetes[0], nombre: "Una campaña", para: "Una campaña de búsqueda bien medida, para empezar con un solo producto o servicio.", incluye: ["La lista de búsquedas de quien está por comprar", "El conteo de clics a WhatsApp, llamadas y formularios, antes de encender", "Una campaña de búsqueda, con sus anuncios", "Revisión diaria las dos primeras semanas", "Un reporte mensual con los resultados y los próximos pasos, explicado"] },
      { ...base("google-ads").paquetes[1], para: "Todas las campañas que tu objetivo necesite, revisadas cada semana.", incluye: ["Google, YouTube, Facebook, Instagram o TikTok, según tu objetivo", "Revisión semanal de búsquedas, anuncios y presupuesto", "Aviso si una plataforma rechaza un anuncio o el gasto se sale de lo acordado", "Una reunión al mes para revisar la meta contigo"] },
      { ...base("google-ads").paquetes[2], para: "Varias marcas, tienda virtual o conexión con el sistema donde llevas a tus clientes.", incluye: ["Varias cuentas o líneas de negocio", "Anuncios de producto para tu tienda virtual", "Las consultas, conectadas con tu sistema de clientes", "Una página para tus anuncios, hecha por nuestro equipo"] },
    ],
    faq: base("google-ads").faq.filter((q) => !q.p.includes("asegurarme")).map((q) =>
      q.p.includes("tipo de campañas")
        ? { ...q, r: "Campañas en Google Ads, Meta Ads (Facebook e Instagram), TikTok Ads y YouTube. En Google aparece tu anuncio cuando alguien busca lo que vendes. En Meta y TikTok llegas a personas que todavía no te buscan. La combinación sale de tu objetivo y de tu rubro." }
        : q,
    ),
    relacionados: { ...base("google-ads").relacionados, titulo: "Qué más ayuda a que tus anuncios traigan consultas", texto: "Si tu web no explica bien lo que vendes, conviene arreglarla antes de pagar anuncios. El SEO te ayuda a depender menos de pagar cada clic." },
  },

  "tienda-virtual": {
    ...base("tienda-virtual"),
    pregunta: "¿Cómo vender más sin responder lo mismo todo el día?",
    cierre: "Tus productos pueden estar a la vista de tus clientes las 24 horas. Diseñemos la tienda virtual que lo haga posible.",
    h1: "Diseño de tiendas virtuales",
    h1Acento: "y catálogos online para recibir pedidos y cotizaciones a toda hora",
    tituloSeo: "Diseño de tiendas virtuales y catálogos para empresas",
    descripcionSeo:
      "Hacemos la tienda virtual o el catálogo online de tu empresa, con SEO, medición y pago en línea o cotización por WhatsApp.",
    bajada:
      "Somos una agencia de marketing y publicidad con IA y nos encargamos del diseño de tiendas virtuales y catálogos para empresas, desde la estrategia hasta la medición de cada pedido. Cada producto tiene su página con fotos y especificaciones, como en el catálogo de 29 equipos que puedes ver más abajo. Tu cliente paga en línea o cotiza por WhatsApp a cualquier hora, y tu equipo recibe el pedido con el producto ya elegido.",
    titulos: {
      video: { h2: "¿Quién le vende a tu cliente cuando ya cerraste el local? Míralo en «El turno de las 11»" },
      oferta: { h2: "Diseño de tiendas virtuales que responden por ti las preguntas de siempre", texto: "Fotos y especificaciones en la página de cada producto, y el precio si vendes con pago en línea. Tu equipo atiende a quien ya eligió." },
      prueba: { h2: "Un catálogo donde el cliente arma su cotización entre 29 equipos", texto: "Diseñamos y programamos esta web para una empresa de equipos solares que vende a tiendas e instaladores, y medimos los clics a WhatsApp y los formularios que se envían." },
      decision: { h2: "Pago en línea si tu cliente compra solo, WhatsApp si pide asesoría", texto: "En los dos casos, cada producto tiene su página y medimos los pedidos o las consultas que recibes." },
    },
    oferta: "Que el pedido llegue con el producto ya elegido",
    promesa: "Tu catálogo completo está en línea y cada pedido llega con lo que tu equipo necesita para cerrarlo.",
    sin: [
      { miedo: "Mandar fotos por chat una por una", porque: "Tu equipo repite la misma respuesta con cada persona que pregunta.", como: "Cada producto tiene su página con fotos y especificaciones." },
      { miedo: "Que el marketplace se quede con tu cliente", porque: "Ahí tu marca compite con muchas otras y no siempre recibes los datos del comprador.", como: "Tu tienda es tuya, y puedes seguir vendiendo en los marketplaces." },
      { miedo: "No saber qué producto trae ventas", porque: "Cuando los pedidos llegan por chat es difícil saber qué producto o qué anuncio los trajo.", como: "Medimos los pedidos y las consultas por producto, y de qué canal llegan, para saber dónde conviene invertir." },
    ],
    prometemos: [
      "Una página por producto, preparada para que Google la lea",
      "La forma de cobrar, decidida antes de diseñar",
      "Los pedidos y las consultas, contados desde que se publica",
      "Las entregas y sus fechas, por escrito antes de empezar",
    ],
    casos: [
      {
        cliente: "Catálogo de equipos solares",
        sector: "Equipos solares para tiendas e instaladores",
        titulo: "Una calculadora ayuda a elegir el equipo y la cotización llega completa",
        texto: "El instalador entra a la página del equipo, revisa sus datos, lo suma a su cotización y la envía. Si no sabe cuál necesita, una calculadora se lo dice a partir de su consumo de luz.",
        servicios: ["Tienda virtual y ecommerce", "Diseño de páginas web"],
        cifras: ["Calculadora con las tarifas de luz de Osinergmin", "Una sola cotización con todos los equipos elegidos"],
        href: "/casos/andet-solar",
        poster: "/images/casos/andet-solar.jpg",
      },
    ],
    relacionados: { ...base("tienda-virtual").relacionados, titulo: "Cómo llevar compradores a tu tienda virtual", texto: "El mismo equipo que diseña tu tienda puede llevarle visitas con campañas, SEO y spots hechos con IA. Google Ads la muestra a quien ya busca tu producto. El SEO trae visitas sin pagar cada clic, aunque toma más tiempo." },
  },

  "videojuegos-a-medida": {
    ...base("videojuegos-a-medida"),
    pregunta: "¿Cómo lograr que más gente se quede en tu stand?",
    // El juego real, en lugar del dibujo de ejemplo.
    mockup: { tipo: "media", src: "/interactivas/livoltek-juego.mp4", poster: "/interactivas/livoltek-juego-portada.jpg", etiqueta: "Solar Island, videojuego para una feria de energía solar" },
    cierre: "En tu próxima feria, dale a la gente una razón para parar y quedarse en tu stand.",
    h1: "Videojuegos para eventos corporativos y ferias",
    h1Acento: "a la medida de tu marca y tu producto",
    tituloSeo: "Videojuegos para eventos corporativos y ferias, a medida",
    descripcionSeo:
      "Creamos el videojuego de tu marca para tu stand, tu evento o tu capacitación. Funciona en pantalla táctil, navegador o celular.",
    bajada:
      "Creamos videojuegos para eventos corporativos y ferias que atraen visitas a tu stand y explican tu producto en pocos minutos. Los diseñamos según tu objetivo, sea dar a conocer un producto, captar datos o capacitar a tu equipo. Funcionan en pantalla táctil, navegador o celular. Somos una agencia de marketing y publicidad con IA, y el mismo equipo también se encarga de la cobertura y los videos con IA de tu evento.",
    titulos: {
      video: { h2: "¿Por qué nadie se detiene en algunos stands? Míralo en «Insert coin»" },
      oferta: { h2: "Un videojuego para eventos corporativos puede explicar tu producto, captar datos o capacitar a tu equipo", texto: "Preparamos el plan estratégico y diseñamos la mecánica (las reglas y los retos), el arte y la experiencia completa." },
      prueba: { h2: "Un videojuego que explica la energía solar encendiendo cuatro casas", texto: "Se llama Solar Island y lo creamos para el stand de Livoltek en ExpoSolar 2026. Calculamos que lo jugaron unas 100 personas en dos días de feria." },
      decision: { h2: "Elige el videojuego según cuánto se queda tu visitante", texto: "Y según lo que quieres que recuerde al irse." },
    },
    oferta: "Visitantes que juegan, entienden tu producto y recuerdan tu marca",
    promesa: "Quien visita tu stand participa y descubre cómo funciona lo que vendes. Tu equipo empieza la conversación con alguien que ya lo entendió.",
    pruebaPublica: {
      texto: "Quien juega instala los equipos hasta completar un sistema de energía solar. En el portafolio lo ves funcionando en el stand.",
      href: "/casos?portafolio=interactivas",
      cta: "Ver el videojuego en el stand",
    },
  },

  "capacitacion-ia": {
    ...base("capacitacion-ia"),
    pregunta: "¿Cómo hacer que la IA trabaje con la información y el estilo de tu empresa?",
    cierre: "Tu equipo ya conoce tu negocio. Con inteligencia artificial puede llevarlo mucho más lejos.",
    h1: "Capacitación en IA para empresas",
    h1Acento: "donde tu equipo crea sus propias soluciones",
    tituloSeo: "Capacitación en IA para empresas | RESUELTO",
    descripcionSeo:
      "Cuatro sesiones en vivo para que tu equipo cree contenido y soluciones con inteligencia artificial, con práctica sobre tu propia empresa.",
    bajada:
      "Nuestra capacitación en IA para empresas enseña a tu equipo a usar la inteligencia artificial en su propio trabajo, desde crear contenido para tu marca hasta resolver en minutos tareas que hoy toman horas. Somos una agencia de marketing y publicidad con IA y la dictamos en cuatro sesiones en vivo, con el método que usamos en nuestros proyectos, entre ellos un agente de IA que ayuda a redactar noticias. Tu equipo termina con una guía de tu marca para la IA, una pieza hecha y el calendario del mes siguiente.",
    titulos: {
      video: { h2: "¿Por qué muchos contenidos hechos con IA se parecen? Míralo en «El mismo molde»" },
      oferta: { h2: "Capacitación en IA para empresas con un método que tu equipo puede repetir", texto: "En cada sesión tu equipo aprende una parte del método y la aplica en un trabajo propio." },
      prueba: { h2: "Aprendes con el equipo que usa IA en spots, páginas web y campañas", texto: "Para Circuito Media, un medio de energía, creamos un agente de IA que ayuda a redactar noticias, y también su página web. Mira otros trabajos donde aplicamos el mismo método." },
      decision: { h2: "Una sesión para empezar o un programa completo para tu equipo", texto: "En los tres niveles se trabaja con tu marca." },
    },
    oferta: "Un equipo que resuelve más, y mejor, con inteligencia artificial",
    promesa: "Cada persona sabe cómo plantear un problema, qué información darle a la IA y cómo revisar el resultado. Tu empresa se queda con un método y no depende de una sola herramienta.",
    sin: [
      { miedo: "Un curso grabado con ejemplos de otras empresas", porque: "Cuesta llevar esos ejemplos al trabajo de tu equipo.", como: "Las sesiones son en vivo y los ejercicios se hacen con tu marca." },
      { miedo: "Aprender una herramienta que cambia el próximo mes", porque: "Las herramientas de IA se renuevan todo el tiempo.", como: "Enseñamos a pensar la idea y a explicársela bien a la IA. Eso sirve con cualquier herramienta." },
      { miedo: "Salir con apuntes y nada hecho", porque: "Es difícil aplicar en el trabajo lo que solo se vio en una presentación.", como: "Cada sesión termina con algo hecho para tu marca." },
    ],
    velocidad: {
      primera: { cuando: "Sesión 2", que: "La guía de tu marca para la IA, escrita por tu equipo. Dice cómo habla, qué muestra y qué evita." },
      final: { cuando: "Sesión 4", que: "Una pieza terminada y el calendario de los próximos 30 días." },
    },
    destacado: {
      tipo: "pasos",
      label: "El programa",
      titulo: "Programa de la capacitación en IA, con cuatro sesiones en vivo de 3.5 horas",
      texto: "En cada una hay explicación y trabajo con tu marca.",
      pasos: [
        { titulo: "La idea", texto: "Qué quiere tu cliente y qué le vas a contar, antes de abrir una herramienta.", seLlevan: "La idea central de tu marca, escrita" },
        { titulo: "La guía", texto: "Todo lo que la IA necesita saber de tu marca para no sonar a cualquiera.", seLlevan: "Una guía de marca que la IA usa cada vez que trabajan" },
        { titulo: "La pieza", texto: "Del guion a la imagen y el video, con el mismo estilo de principio a fin.", seLlevan: "Una pieza de tu marca, terminada" },
        { titulo: "La rutina", texto: "Quién hace qué, cómo se revisa, qué se mide y qué tarea repetida de tu área pueden resolver con IA.", seLlevan: "El calendario de contenido de 30 días" },
      ],
    },
    prometemos: [
      "Cuatro sesiones en vivo, preparadas con tu marca",
      "Ejercicios en todas las sesiones",
      "Una guía, una pieza y un calendario hechos por tu equipo",
      "Una forma de trabajar definida al terminar",
    ],
    pruebaPublica: {
      texto: "Así trabajamos también nuestra propia marca. Primero la idea y la guía, después la IA. En la página de spots puedes ver trabajos que hicimos para otras empresas.",
      href: "/servicios/spot-publicitario-ia#acto-2",
      cta: "Ver el comercial de WIN y otros videos",
    },
    paquetes: [
      { ...base("capacitacion-ia").paquetes[0], para: "Para que todo el equipo parta de la misma idea antes de producir.", incluye: ["Una sesión en vivo de 3.5 horas", "Qué contar de tu marca y cómo contarlo", "Una pieza producida en vivo, para ver el proceso completo", "Plantillas para seguir por su cuenta"] },
      { ...base("capacitacion-ia").paquetes[1], base: "El programa completo, con tu marca:", para: "Para que tu equipo termine produciendo por su cuenta.", incluye: ["Cuatro sesiones en vivo de 3.5 horas", "La guía de tu marca para la IA, escrita en clase", "Una pieza de tu marca, hecha por tu equipo", "El calendario de contenido de 30 días", "Quién hace qué y cómo se revisa cada pieza"] },
      { ...base("capacitacion-ia").paquetes[2] },
    ],
    faq: [...base("capacitacion-ia").faq.map((q) =>
      q.p.includes("llevan")
        ? { ...q, r: "Con el programa completo, la guía de tu marca para la IA, una pieza terminada y el calendario de contenido de los próximos 30 días. Con la sesión intensiva, una pieza producida en vivo y plantillas para seguir." }
        : q.p.includes("quién")
          ? { ...q, r: "Para equipos de marketing y para otras áreas que quieran aplicar la IA en su trabajo. Cuéntanos qué tareas hacen y preparamos los ejercicios con ese contenido." }
          : q,
    ),
      { p: "¿Y si quiero aprender por mi cuenta?", r: "Esta capacitación es para equipos de empresa. Si quieres aprender por tu cuenta, está RESUELTO Academy, nuestra comunidad en línea sobre creatividad publicitaria con IA. La encuentras al pie de esta página, donde dice Academy." },
    ],
    relacionados: { ...base("capacitacion-ia").relacionados, texto: "Si necesitas publicar mientras tu equipo aprende, nosotros hacemos el spot. Y si la capacitación es para todo tu personal, podemos convertirla en un videojuego con puntaje." },
  },
};
