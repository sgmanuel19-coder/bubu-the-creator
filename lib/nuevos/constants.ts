// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
import { SITE as BASE } from "@/lib/constants";

type Caso = (typeof BASE.proof.cases)[number];

const CASO_ANDET: Caso = {
        slug: "andet-solar",
        image: "/images/casos/andet-solar.jpg",
        client: "ANDET Solar",
        sector: "Equipos solares",
        era: "ia",
        industry: "energia",
        problem: "ANDET Solar vende equipos de energía solar a tiendas, instaladores y empresas. Era una marca nueva y no tenía una web donde su cliente encontrara el equipo, calculara cuál necesita y pidiera una cotización.",
        solution: "Una web de más de 50 páginas, con un catálogo de 29 equipos que se suman a una cotización y una calculadora solar con las tarifas de luz de Osinergmin. También escribimos una guía y artículos que explican esas tarifas, porque es parte de lo que la gente busca en Google. Y medimos los clics a WhatsApp y los formularios que se envían desde la web.",
        result: "Pasó de 0 a 70 clics orgánicos al mes desde Google en las primeras semanas, sin contar los clics de anuncios. Datos de Google Search Console, 2026.",
      };

// Los casos principales son WIN, Hexing Group y Wellmax (Roberth, 25-dic-2026).
// Respaldo: facturas y constancias de servicio de 2026 (01-ESTADO.md). El merch no se menciona aquí.
const CASO_HEXING: Caso = {
        slug: "hexing-group",
        image: "/videos/casos/zlink.jpg",
        client: "Hexing Group",
        sector: "Energía y agua",
        era: "ia",
        industry: "energia",
        problem: "Hexing Group reúne a Hexing, Livoltek y Z-Link, tres marcas con tecnología para medir y usar mejor la energía y el agua. Venden productos técnicos, desde baterías y equipos solares hasta medidores de agua.",
        solution: "Trabajamos con las tres marcas. Para Livoltek cubrimos ExpoSolar 2025 y 2026, creamos el videojuego de su stand y trabajamos el posicionamiento SEO de su web en el Perú. Para Z-Link cubrimos Expo Agua 2026 y pusimos en marcha una demostración con medidores de agua funcionando. Para Hexing nos encargamos del stand del XII CEDELEF en Cusco y de un video de sus medidores hecho con IA.",
        // Dato: «Leads comerciales SEO» 3 (may) a 18 (ago), SEM 0. Reporte de marketing
        // de Livoltek, agosto de 2025. Roberth aprobó usarlo aquí, con fechas, el 25-dic-2026.
        result: "Entre mayo y agosto de 2025, los contactos comerciales que llegaron desde buscadores a la web de Livoltek en el Perú pasaron de 3 a 18 al mes, sin pagar anuncios en Google. El mismo equipo acompañó a las tres marcas en cuatro ferias entre 2025 y 2026.",
      };

// Textos de los casos en palabras del cliente. Solo cifras que ya estaban en el
// caso; se quitó lo que no tiene respaldo («marca líder», «se agotaban»).
const TEXTOS: Record<string, Partial<Record<"sector" | "problem" | "solution" | "result" | "iaRole", string>>> = {
  "win-internet": {
    problem: "Muchas marcas de internet hablan de velocidad y no es fácil notar la diferencia. WIN necesitaba explicar su servicio en redes de una forma que la gente quisiera ver.",
    solution: "Creamos una serie que enseña sobre internet, respuestas a preguntas de clientes, tendencias llevadas a la marca y campañas comerciales.",
    result: "+2.5M vistas al año en TikTok, sin pauta (dato de 2026), y +99 piezas publicadas.",
    iaRole: "Con IA buscamos los temas del mes, los formatos y el calendario. La IA trabaja con una guía de cómo habla WIN.",
  },
  livoltek: {
    sector: "Energía solar",
    problem: "Livoltek vende los equipos de un sistema de energía solar, desde el inversor, que convierte la energía de los paneles en electricidad para usar, hasta la batería que la guarda y el medidor que la registra. Necesitaba que un gerente entendiera todo el sistema en una feria o en una reunión.",
    solution: "Con IA mostramos conceptos técnicos de la energía solar que no se ven a simple vista. También hicimos un video de su participación junto a BCP en ExpoSolar 2025, la cobertura de la feria y un video en formato pódcast. En ExpoSolar 2026 volvimos a cubrir la feria y creamos Solar Island, un videojuego donde el visitante instala los equipos de la marca hasta encender cuatro casas.",
    result: "Calculamos que unas 100 personas jugaron Solar Island en dos días de feria. El video y la cobertura quedaron como herramientas para su equipo de ventas, en reuniones con gerentes, presentaciones y próximas ferias.",
    iaRole: "Con IA mostramos juntos el equipo que convierte la energía, la batería que la guarda y el medidor que la registra.",
  },
  wellmax: {
    sector: "Iluminación LED",
    problem: "Wellmax tiene un catálogo amplio de iluminación LED y quería mostrar sus productos todo el mes, sin armar un equipo de grabación.",
    solution: "Hacemos con IA los videos de producto, las historias de marca y el plan de contenido. La IA trabaja con una guía de Wellmax y nuestro equipo corrige cada pieza.",
    result: "Wellmax sigue como cliente y cada mes recibe videos de producto e historias de marca.",
    iaRole: "La IA genera las imágenes y los videos de producto. El guion, la selección y la corrección los hace nuestro equipo.",
  },
  redondos: {
    sector: "Alimentos",
    problem: "En Navidad todas las marcas de alimentos publican a la vez. Redondos quería que se hablara de sus productos navideños durante toda la temporada.",
    solution: "Una campaña con el medallista olímpico Stefano Peschiera, con recetas, promociones y un calendario de adviento de Redondos que se sorteó en redes.",
    result: "El video central tuvo +150K vistas y +5,000 comentarios en 24 horas. La campaña sumó +2.5M de vistas.",
  },
  "wong-cencosud": {
    sector: "Supermercados",
    problem: "Wong lanza productos y campañas de temporada al mismo tiempo. Necesitaba contenido para todas, a tiempo y con la misma imagen de marca.",
    solution: "Durante año y medio hicimos el contenido de lanzamientos y campañas de temporada, tanto el que se publica en redes como el que va con pauta.",
    result: "+300 piezas de contenido en año y medio.",
  },
  "manana-me-caso": {
    sector: "Cine",
    problem: "Una película compite por atención meses antes del estreno. Mañana Me Caso quería que el público la siguiera desde el rodaje.",
    solution: "Cubrimos el rodaje con detrás de cámaras y momentos del elenco con Philip Chujoy, Mayra Goñi y Flavia Laos, para la cuenta de la película y las cuentas de ellos.",
  },
};

const casos: Caso[] = BASE.proof.cases.map((c) => ({ ...c, ...TEXTOS[c.slug] }) as Caso);
casos.splice(casos.findIndex((c) => c.slug === "livoltek") + 1, 0, CASO_ANDET);
casos.splice(casos.findIndex((c) => c.slug === "win-internet") + 1, 0, CASO_HEXING);

export const SITE = {
  ...BASE,
  professionalTitle: "Socio y director creativo de Resuelto",
  proof: {
    ...BASE.proof,
    cases: casos,
    industries: [
      { key: "telecom", icon: "📡", label: "Telecomunicaciones", brands: ["WIN Internet"], highlight: true },
      { key: "energia", icon: "⚡", label: "Energía solar", brands: ["Hexing", "Livoltek", "Z-Link"], highlight: true },
      { key: "banca", icon: "🏦", label: "Banca / Finanzas", brands: ["BCP", "Interbank"] },
      { key: "retail", icon: "🛒", label: "Supermercados y tiendas", brands: ["Wong", "Cencosud", "Wellmax"], highlight: true },
      { key: "fmcg", icon: "🍗", label: "Alimentos y consumo masivo", brands: ["Redondos", "San Fernando", "Costa"] },
      { key: "construccion", icon: "🏗️", label: "Construcción / Industria", brands: ["Holcim"] },
      { key: "automotriz", icon: "🚗", label: "Automotriz", brands: ["BYD"] },
      { key: "moda", icon: "👟", label: "Moda / Calzado / Deporte", brands: ["Footloose", "Boogie", "I-RUN"] },
      { key: "inmobiliario", icon: "🏢", label: "Inmobiliario", brands: ["Remax", "+10 inmobiliarias"] },
      { key: "entretenimiento", icon: "🎬", label: "Entretenimiento", brands: ["Mañana Me Caso"] },
    ],
  },
  cta: {
    title: ["Cuéntanos tu proyecto", "y creamos la solución."],
    body: "Cuéntanos qué vendes, a quién y para cuándo lo necesitas. Con esos datos preparamos tu propuesta.",
    disclaimer: "La primera conversación dura 30 minutos y la usamos para entender qué vendes.",
    ctaPrimary: "Agendar una llamada",
    ctaSecondary: "Escribir por WhatsApp",
    riskReversal: "Si no somos la agencia para tu caso, te lo decimos.",
  },
};
