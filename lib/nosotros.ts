// ============================================================
// SOBRE NOSOTROS — DATA EDITABLE
//
// Fotos: colocar en /public/images/equipo/ y poner la ruta en `photo`
// (hoy en null → se muestra el placeholder con iniciales).
// ============================================================

export type Socio = {
  n: string;
  id: string;
  nombre: string;
  iniciales: string;
  roles: string[];
  accentRgb: string;
  photo: string | null;
  bio: string;
  marcas: string;
  // Dónde trabaja además de Resuelto. Va aparte de las marcas porque no es un
  // cliente de la agencia. No se nombran los clientes de esa empresa.
  equipo?: { empresa: string; texto: string; logo?: string };
  // Oculta al socio del sitio sin borrar su ficha. Para volver a mostrarlo,
  // basta con quitar la línea `oculto: true` de su entrada.
  oculto?: boolean;
};

export const SOCIOS: Socio[] = [
  {
    n: "01",
    id: "manuel-severo",
    nombre: "Manuel Severo",
    iniciales: "MS",
    roles: ["Dirección creativa", "Contenido y video con IA"],
    accentRgb: "26,128,255",
    photo: "/images/equipo/manuel.jpg",
    bio: "Escribe la idea y el guion de tu spot, y decide qué toma se queda y cuál se rehace. Antes trabajó en Fahrenheit DDB, Quanticofilms y TBWA Perú.",
    marcas: "WIN Internet · Livoltek · Wong · BCP · Cencosud · Metro · Redondos · San Fernando",
  },
  {
    n: "02",
    id: "julio-pena",
    nombre: "Julio Peña",
    iniciales: "JP",
    roles: ["Dirección de arte", "Páginas web y videojuegos"],
    accentRgb: "219,92,140",
    photo: "/images/equipo/julio.jpg",
    bio: "Dirige el arte y la identidad visual de cada proyecto, de la exploración con IA al acabado final. También diseña las páginas web y los videojuegos, y construye las automatizaciones de la agencia.",
    marcas: "Livoltek · Hexing · Z-Link · EKICORP · Kalimbo · Grimm Store",
  },
  {
    n: "03",
    id: "roberth-reyes",
    nombre: "Roberth Reyes",
    iniciales: "RR",
    roles: ["Estrategia y anuncios", "Eventos", "Música y sonido"],
    accentRgb: "0,169,196",
    photo: "/images/equipo/roberth.jpg",
    bio: "Dirige la estrategia de marketing, las campañas en Google, Meta y TikTok Ads, el SEO y los eventos, y convierte los datos en decisiones para cada marca. También produce la música de los spots.",
    // Tres sedes y clientes globales: Mercado Negro, entrevista a la líder del COE
    // para España y Latam (leído el 25-dic-2026). Logo oficial de havasmedianetwork.com,
    // versión para fondo claro, por eso va sobre una placa clara.
    equipo: { empresa: "Havas", texto: "Forma parte del Center of Excellence (COE) de Havas, que gestiona campañas digitales para clientes globales desde tres sedes, Perú, España e India.", logo: "/images/equipo/havas-media-network.png" },
    marcas: "Hexing Group (Hexing, Livoltek y Z-Link) · Tinbet · Novum Solar · Niko International · y muchas más",
  },
];

// Lo que realmente se pinta en /sobre-mi. El conteo del índice ("01 / 0N")
// sale de acá, así que se ajusta solo al ocultar o mostrar a alguien.
export const SOCIOS_VISIBLES = SOCIOS.filter((s) => !s.oculto);

// Tesis de la agencia.
export const MANIFIESTO = [
  "Para WIN Internet creamos contenido de TikTok que suma más de 2.5 millones de vistas al año. Para Hexing Group trabajamos en SEO, videos con IA, cuatro ferias y un videojuego.",
  "Parte del equipo tiene experiencia en agencias como Havas, Fahrenheit DDB y TBWA Perú.",
  "El equipo que escribe tu spot también diseña tu web y mide tus campañas. Producimos con inteligencia artificial, y una persona revisa cada pieza antes de entregarla.",
];
