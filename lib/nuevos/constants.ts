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
        result: "En sus primeros 28 días en línea recibió 48 clics desde Google. En los 28 siguientes, 70, con los anuncios de Google en pausa. Entre el 25 de noviembre y el 22 de diciembre hubo 15 clics a WhatsApp o formularios enviados, y 10 llegaron desde Google. Datos de Google Search Console y Google Analytics, 2026.",
      };

const casos: Caso[] = [...BASE.proof.cases];
casos.splice(casos.findIndex((c) => c.slug === "livoltek") + 1, 0, CASO_ANDET);

export const SITE = {
  ...BASE,
  professionalTitle: "Socio y director creativo de Resuelto",
  proof: {
    ...BASE.proof,
    cases: casos,
    industries: [
      { key: "telecom", icon: "📡", label: "Telecomunicaciones", brands: ["WIN Internet"], highlight: true },
      { key: "energia", icon: "⚡", label: "Energía solar", brands: ["Livoltek"], highlight: true },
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
    title: ["¿Tienes un proyecto", "parecido?", "Conversemos."],
    body: "Cuéntanos qué vendes, a quién y para cuándo lo necesitas. Con esos datos preparamos tu propuesta.",
    disclaimer: "La primera conversación dura 30 minutos y no te compromete a nada.",
    ctaPrimary: "Agendar una llamada",
    ctaSecondary: "Escribir por WhatsApp",
    riskReversal: "Si no somos la agencia para tu caso, te lo decimos.",
  },
};
