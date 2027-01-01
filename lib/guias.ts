// ============================================================
// GUÍAS — CONTENIDO DE /noticias/[slug]
//
// Una guía responde una pregunta que la gente escribe en Google antes de
// contratar («cuánto cuesta un spot publicitario»). El texto trabaja
// para el buscador; la prueba la pone la pieza en video de cada guía.
//
// Reglas (doc 72 de SEO, dic-2026):
//   · El primer párrafo responde la pregunta completa, con cifra.
//   · Toda cifra de terceros lleva fuente en `fuentes`, abierta y leída.
//   · Los precios de Resuelto son los publicados en servicios-detalle.ts.
//     Si cambian allá, se cambian aquí.
//   · El spot se presenta SIN set ni rodaje: es el mensaje de la web, los
//     anuncios y LinkedIn. La guía del spot no lleva país en título ni URL
//     porque la campaña también corre en Argentina y Chile.
//   · Solo piezas de clientes que ya están publicadas en /casos.
// ============================================================

import { GUIAS_SERIE } from "./guias-serie";

export type Bloque =
  | { tipo: "p"; texto: string }
  | { tipo: "lista"; items: { t?: string; d: string }[]; orden?: boolean }
  | { tipo: "tabla"; titulo: string; cabeza: string[]; filas: string[][]; nota?: string }
  | { tipo: "h3"; texto: string };

export type Guia = {
  slug: string;
  titulo: string; // H1
  tituloSeo: string; // ≤ 60 caracteres
  descripcion: string; // ≤ 155 caracteres
  resumen: string; // tarjeta en /noticias
  respuesta: string; // primer párrafo: la respuesta completa
  publicado: string; // ISO
  actualizado: string; // ISO
  servicio: string; // id de /servicios
  soloNoticias?: boolean; // no se lista en la página del servicio
  tema?: string; // etiqueta de la tarjeta en /noticias
  cierre?: { h2: string; texto: string }; // cuando el artículo habla de todo el marketing y no de un solo servicio
  relacionadas: string[]; // slugs de otras guías
  caso?: { titulo: string; href: string }; // caso real que se enlaza al final
  video: { src: string; poster: string; titulo: string; pie: string; href: string };
  secciones: { h2: string; bloques: Bloque[] }[];
  faq: { p: string; r: string }[];
  fuentes: { nombre: string; url: string; fecha: string }[];
};

// Los artículos de la serie van primero para que los tres últimos, que son los que
// muestra la portada, sigan siendo los mismos.
export const GUIAS: Guia[] = [
  ...GUIAS_SERIE,
  {
    slug: "cuanto-cuesta-un-spot-publicitario",
    titulo: "¿Cuánto cuesta un spot publicitario con IA, sin rodaje?",
    tituloSeo: "Cuánto cuesta un spot publicitario con IA, sin rodaje",
    descripcion:
      "Un spot con IA, sin set ni rodaje, parte de USD 1,500. Mira qué incluye, qué sube el precio y cuánto cuesta uno tradicional.",
    resumen: "Cuánto cuesta, qué incluye, qué sube el precio y en qué se diferencia de un spot tradicional.",
    respuesta:
      "Un spot publicitario hecho con IA, sin set ni rodaje, parte de USD 1,500 más impuestos en Resuelto. Incluye la idea, el guion, la producción, el sonido y las versiones para TV y redes. No hay filmación. Cada escena se crea con IA y la dirige nuestro equipo. Aparte va la pauta, que es lo que pagas para que el anuncio se vea. Si la necesitas, el mismo equipo lleva la campaña en Google, Meta y TikTok y te explica los resultados.",
    publicado: "2026-12-23",
    actualizado: "2026-12-31",
    servicio: "spot-publicitario-ia",
    relacionadas: ["como-se-hace-un-spot-publicitario-con-ia", "video-con-ia-o-video-real"],
    video: {
      src: "/videos/comercial-07.mp4",
      poster: "/images/portfolio/posters/comercial-07.jpg",
      titulo: "Spot hecho con IA para WIN Internet",
      pie: "Comercial hecho con IA para WIN Internet.",
      href: "/casos/win-internet",
    },
    secciones: [
      {
        h2: "¿Qué incluye un spot con IA desde USD 1,500?",
        bloques: [
          { tipo: "p", texto: "Una pieza terminada y lista para publicarse, pensada para la empresa que lanza un producto, presenta un servicio o abre una campaña. Esto es lo que entra." },
          {
            tipo: "lista",
            items: [
              { t: "La idea y el guion.", d: "Qué tiene que recordar tu cliente y cómo se cuenta." },
              { t: "El storyboard.", d: "El comercial en viñetas. Lo apruebas antes de generar la primera escena." },
              { t: "La generación con IA.", d: "Cada escena dirigida, con el mismo personaje de principio a fin." },
              { t: "La edición, el color y el sonido.", d: "Incluye la música y los efectos." },
              { t: "Las versiones.", d: "Para TV, YouTube, Meta y formato vertical." },
            ],
          },
        ],
      },
      {
        h2: "¿Qué sube el precio de un spot con IA?",
        bloques: [
          {
            tipo: "lista",
            items: [
              { t: "La duración.", d: "Uno de 60 segundos tiene más escenas que uno de 15." },
              { t: "Los personajes.", d: "Mantener iguales a varios personajes en todas las escenas toma más intentos que trabajar con uno." },
              { t: "Los diálogos a cámara.", d: "Hay que sincronizar los labios con la voz." },
              { t: "La música y la voz.", d: "Una canción original o un locutor profesional suman al precio base." },
            ],
          },
          { tipo: "p", texto: "Cuéntanos esos datos cuando pidas tu cotización y recibes una propuesta por escrito." },
        ],
      },
      {
        h2: "¿Por qué puede costar menos que un spot tradicional?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Porque no pagas lo que rodea a una filmación, como cámaras, set, locación, permisos, casting y traslados. Pagas la dirección, es decir, la idea y el criterio para que cada escena quede bien.",
          },
          {
            tipo: "p",
            texto:
              "También cambia lo que puedes contar. Para Acceso Smart hicimos un comercial de 40 segundos con la misma escena en cuatro épocas, de 2026 hacia atrás hasta la prehistoria, y los mismos dos personajes. No hubo un solo día de rodaje.",
          },
        ],
      },
      {
        h2: "¿Cuánto cuesta un spot publicitario con rodaje?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Depende de los actores, las locaciones y los días de filmación. Dos empresas del Perú publican referencias de 2026. Una observa en el mercado rangos de S/ 18,000 a S/ 350,000 por la producción, y la otra publica de USD 5,000 a USD 40,000. En otro país los montos cambian.",
          },
          {
            tipo: "tabla",
            titulo: "Spot con rodaje en el Perú, precios publicados en 2026",
            cabeza: ["Tipo de spot", "Precio", "Quién lo publica"],
            filas: [
              ["Spot corto de 15 a 30 segundos, con dirección creativa", "S/ 18,000 a S/ 45,000", "La Cura"],
              ["Spot para digital, un día de rodaje y una o dos locaciones", "USD 5,000 a USD 15,000", "B.CONTENT"],
              ["Comercial de 30 segundos para TV abierta, con talento conocido", "USD 15,000 a USD 40,000", "B.CONTENT"],
              ["Spot premium de 30 a 60 segundos, con talento y varias locaciones", "S/ 60,000 a S/ 180,000", "La Cura"],
              ["Spot grande, con celebridad o producción extensa", "S/ 120,000 a S/ 350,000", "La Cura"],
            ],
            nota: "Solo producción, sin pauta. Los precios no incluyen IGV, salvo el del spot grande, donde La Cura no dice si lo incluye. Los de La Cura son rangos que observa en el mercado, no sus tarifas.",
          },
        ],
      },
      {
        h2: "¿Y si necesito mostrar algo real?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Un spot con IA no necesita rodaje. Si además quieres mostrar tu planta, tu equipo o el testimonio de un cliente, es un servicio aparte y también lo hacemos. Vamos a grabar a donde lo necesites y completamos lo filmado con escenas hechas con IA, como el interior de una máquina o la escala de una obra. Se cotiza según el lugar.",
          },
        ],
      },
      {
        h2: "Qué pedir antes de aceptar una cotización de spot",
        bloques: [
          {
            tipo: "lista",
            items: [
              { d: "Un spot terminado que puedas ver completo." },
              { d: "Cómo van a mantener igual a tu producto y a tu personaje en todas las escenas." },
              { d: "El precio con partidas separadas y si incluye impuestos." },
              { d: "Cuántas rondas de cambios entran y cuánto cuesta la siguiente." },
              { d: "Qué versiones recibes, por ejemplo de 30, 15 y 6 segundos, en horizontal y en vertical." },
              { d: "Por cuánto tiempo y en qué medios puedes usar la imagen, la voz y la música." },
              { d: "Las fechas de guion aprobado, primera versión y entrega final." },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Cuánto demora un spot con IA?",
        r: "Depende de la cantidad de piezas. Primero apruebas guion, storyboard y estilo visual. En Resuelto, la fecha de entrega va por escrito en la propuesta.",
      },
      {
        p: "¿El precio incluye la pauta en TV o redes?",
        r: "No. Una cosa es producir el spot y otra pagar para que se vea. La pauta se contrata con el canal de televisión o se paga a Google, Meta o TikTok. Define ese monto antes de cerrar la producción.",
      },
      {
        p: "¿Un spot hecho con IA se puede pasar en televisión?",
        r: "Depende de los requisitos técnicos y de contenido de cada canal. Nosotros lo entregamos también en formato para TV. Pídele al canal sus requisitos antes de producir.",
      },
      {
        p: "¿Trabajan con empresas de otros países?",
        r: "Sí. Un spot con IA no necesita rodaje, así que se puede trabajar a distancia.",
      },
    ],
    fuentes: [
      { nombre: "La Cura, tarifas de marketing y publicidad en Perú", url: "https://lacura.pe/cifras/", fecha: "mayo de 2026" },
      { nombre: "La Cura, cuánto cobra una productora de video en Perú", url: "https://lacura.pe/blog/cuanto-cobra-productora-video-peru/", fecha: "mayo de 2026" },
      { nombre: "B.CONTENT, cuánto cuesta un spot publicitario en Perú", url: "https://bcontent.media/b-side/cuanto-cuesta-spot-publicitario-peru/", fecha: "septiembre de 2026" },
    ],
  },

  {
    slug: "cuanto-cuesta-una-pagina-web-en-peru",
    titulo: "¿Cuánto cuesta una página web para empresas en el Perú?",
    tituloSeo: "Cuánto cuesta una página web en Perú para empresas",
    descripcion:
      "Precios de landing, web corporativa y tienda virtual en el Perú, cuánto cuesta mantenerla cada año y qué pedir antes de contratar.",
    resumen: "Precios publicados en el Perú para una página de campaña, una web de empresa o una tienda virtual, cuánto cuesta mantenerla y qué pedir por escrito.",
    respuesta:
      "Depende del tipo. En el Perú, una web de una sola página, o landing, se ofrece desde S/ 199. Una web corporativa de 5 a 8 páginas va de S/ 1,800 a S/ 6,000, y una tienda virtual con más de 100 productos parte de S/ 8,000, según lo que recopila Flama Creators. En Resuelto la landing parte de USD 350 y la web corporativa, de USD 1,200, más IGV.",
    publicado: "2026-12-23",
    actualizado: "2026-12-23",
    servicio: "diseno-paginas-web",
    caso: { titulo: "Así hicimos la página web de ANDET Solar, con catálogo y calculadora", href: "/casos/andet-solar" },
    relacionadas: ["cuanto-cuesta-un-spot-publicitario"],
    video: {
      src: "/videos/vsl/vsl-03-diseno-paginas-web.mp4",
      poster: "/images/vsl/vsl-03-diseno-paginas-web.jpg",
      titulo: "La puerta pintada: por qué una web no trae contactos",
      pie: "La puerta pintada, nuestro video sobre las webs que nadie encuentra.",
      href: "/servicios/diseno-paginas-web",
    },
    secciones: [
      {
        h2: "Precios de una página web en el Perú según el tipo",
        bloques: [
          {
            tipo: "p",
            texto:
              "La primera pregunta no es cuánto cuesta, sino para qué la quieres. Una página para recibir anuncios, una web que presenta a la empresa y una tienda con carrito son tres proyectos distintos.",
          },
          {
            tipo: "tabla",
            titulo: "Precios publicados en 2026",
            cabeza: ["Tipo de web", "Precio", "Quién lo publica"],
            filas: [
              ["Landing en paquete", "S/ 199 a S/ 950", "Flama Creators, ofertas de agencias"],
              ["Landing de una página", "S/ 300 a S/ 1,800", "Flama Creators, guías de mercado"],
              ["Landing de una página", "S/ 950 a S/ 1,850 más IGV", "KOM, sus planes en promoción"],
              ["Landing para campañas, con textos y medición de contactos", "Desde USD 350 más IGV", "Resuelto, nuestro precio"],
              ["Web corporativa de 5 a 8 páginas", "S/ 1,800 a S/ 6,000", "Flama Creators, guías de mercado"],
              ["Web corporativa con una página por servicio", "Desde USD 1,200 más IGV", "Resuelto, nuestro precio"],
              ["Tienda virtual de hasta 100 productos", "S/ 3,000 a S/ 8,000", "Flama Creators, guías de mercado"],
              ["Tienda virtual de más de 100 productos", "S/ 8,000 a S/ 25,000 o más", "Flama Creators, guías de mercado"],
            ],
            nota: "Los precios que recopila Flama Creators no aclaran si incluyen IGV. También hay paquetes baratos de web, de S/ 300 a S/ 2,500, y de tienda, de S/ 450 a S/ 3,490. Los precios de KOM son de diciembre de 2026.",
          },
          {
            tipo: "p",
            texto:
              "Nuestra landing no es la más barata de la tabla. Incluye los textos, el contacto por WhatsApp y formulario, la base para que Google la lea y la medición de cada contacto. Si solo necesitas una página de presentación y ya tienes los textos, un paquete más barato te alcanza.",
          },
        ],
      },
      {
        h2: "¿Por qué dos cotizaciones de la misma web son tan distintas?",
        bloques: [
          { tipo: "p", texto: "Porque casi nunca cotizan lo mismo. Estas partes pueden mover mucho el monto. Revisa que estén escritas en cada propuesta." },
          {
            tipo: "lista",
            items: [
              { t: "Los textos y las fotos.", d: "¿Los pones tú o los hace la agencia? Si nadie lo aclara, la web se queda esperando tu contenido." },
              { t: "Plantilla o diseño propio.", d: "Una plantilla sale más rápido y más barata. El problema aparece cuando necesitas algo que la plantilla no trae." },
              { t: "Lo que Google necesita.", d: "Una página por servicio, títulos con lo que busca tu cliente, y buena velocidad. Conviene decidirlo antes de construir, porque cambiarlo después puede obligar a rehacer páginas." },
              { t: "La medición.", d: "Saber qué visita terminó en un WhatsApp o en un formulario. Sin eso no sabes si la web sirve." },
              { t: "Las conexiones.", d: "Los pagos en línea, las reservas, el enlace con tu sistema de ventas o un segundo idioma suelen cotizarse aparte, salvo que el paquete los incluya. Flama Creators calcula entre S/ 800 y S/ 1,500 por conectar el servicio que procesa los pagos con tarjeta." },
            ],
          },
        ],
      },
      {
        h2: "¿Cuánto cuesta mantener una página web al año?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Hay un gasto fijo que conviene preguntar antes de firmar: el dominio, que es tu dirección en internet, y el hosting, que es donde vive la web. KOM, por ejemplo, cobra S/ 350 más IGV al año por renovar los dos en sus landing, junto con el certificado de seguridad, el que pone el candado en el navegador.",
          },
          {
            tipo: "p",
            texto:
              "El mantenimiento es otra cosa: actualizaciones, copias de seguridad y cambios de contenido. Flama Creators lo ubica entre S/ 200 y S/ 600 al mes para una web corporativa y entre S/ 300 y S/ 800 para una tienda. Si tu web cambia poco, quizá no necesitas pagarlo todos los meses. Pregunta cuánto cuesta un cambio suelto.",
          },
        ],
      },
      {
        h2: "¿Landing page o web corporativa?",
        bloques: [
          {
            tipo: "tabla",
            titulo: "Cuál te sirve según tu caso",
            cabeza: ["Tu situación", "Lo que te conviene"],
            filas: [
              ["Vas a poner anuncios para un solo servicio", "Landing"],
              ["Quieres probar una oferta antes de invertir más", "Landing"],
              ["Vendes varios servicios y quieres salir en Google por cada uno", "Web corporativa"],
              ["Tus clientes te revisan antes de aprobarte como proveedor", "Web corporativa"],
              ["Tienes catálogo y quieres cobrar o cotizar en línea", "Tienda virtual"],
            ],
          },
          {
            tipo: "p",
            texto: "Si dudas entre las dos primeras, empieza por la landing. Una web corporativa bien hecha puede sumarla después como una página más.",
          },
        ],
      },
      {
        h2: "Qué pedir por escrito antes de contratar tu página web",
        bloques: [
          {
            tipo: "lista",
            items: [
              { d: "Que el dominio quede a nombre de tu empresa. Si queda a nombre del proveedor, cambiarte puede complicarse." },
              { d: "Los accesos al hosting, al panel y a Google Analytics desde el primer día." },
              { d: "Cuánto cuesta renovar el segundo año." },
              { d: "Quién escribe los textos y cuántas rondas de cambios entran." },
              { d: "La velocidad en celular, medida con PageSpeed, que es una herramienta gratuita de Google." },
              { d: "Un cronograma con la fecha de cada etapa, incluida la de tus textos y fotos." },
            ],
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Puedo hacer mi página web gratis?",
        r: "Sí, con un creador de páginas y una plantilla. Es buena opción si estás probando una idea. Cuando la web tiene que traer clientes o respaldar una venta grande, vas a querer medir los contactos y tener una página por servicio. Revisa que el creador y la plantilla que elijas lo permitan.",
      },
      {
        p: "¿Mi web va a salir en Google apenas se publique?",
        r: "No de inmediato. Google primero la encuentra y la registra, y llegar a los primeros resultados suele tardar meses, según tu competencia y tu contenido. Si necesitas contactos pronto, puedes sumar anuncios de Google mientras tanto, que se pagan aparte.",
      },
      {
        p: "¿Cuánto demora hacer una página web?",
        r: "Depende del tipo de sitio y, sobre todo, de quién prepara textos y fotos. En Resuelto la primera semana es para aprobar la estrategia, y antes de empezar recibes un cronograma con la fecha de cada etapa.",
      },
      {
        p: "¿Cuánto cuesta una tienda virtual en el Perú?",
        r: "Flama Creators ubica una tienda de hasta 100 productos entre S/ 3,000 y S/ 8,000, y desde S/ 8,000 si el catálogo es más grande. A eso se suman la comisión de quien procesa los pagos con tarjeta y el trabajo de subir los productos al catálogo.",
      },
    ],
    fuentes: [
      { nombre: "Flama Creators, cuánto cuesta una página web en Lima", url: "https://flamacreators.com/cuanto-cuesta-pagina-web-lima", fecha: "actualizado en septiembre de 2026, con precios leídos en diciembre" },
      { nombre: "KOM, cuánto cuesta una landing page en Perú", url: "https://kom.pe/cuanto-cuesta-una-landing-page-en-peru/", fecha: "diciembre de 2026" },
    ],
  },

  {
    slug: "como-se-hace-un-spot-publicitario-con-ia",
    titulo: "¿Cómo se hace un spot publicitario con inteligencia artificial?",
    tituloSeo: "Cómo hacer un spot publicitario con IA, paso a paso",
    descripcion:
      "Los cinco pasos para hacer un spot con IA, un guion de 30 segundos como ejemplo, cuánto dura y qué herramienta sirve para cada parte.",
    resumen: "Los cinco pasos, un guion de 30 segundos como ejemplo, qué herramienta sirve para cada parte y cuándo no basta con la IA.",
    respuesta:
      "Un spot publicitario con IA se hace en cinco pasos, sin set ni rodaje. Son la idea y el guion, el storyboard (el comercial dibujado en viñetas), la generación de cada toma, o escena corta, con IA, la edición con color y sonido, y las versiones para cada canal. La herramienta importa menos de lo que parece. Lo que más se nota es si cada toma se dibujó antes de generar la primera imagen. Sirve para lanzar un producto, presentar un servicio o explicar algo difícil de filmar. Más abajo tienes un guion de 30 segundos como ejemplo.",
    publicado: "2026-12-23",
    actualizado: "2026-12-31",
    servicio: "spot-publicitario-ia",
    relacionadas: ["cuanto-cuesta-un-spot-publicitario", "video-con-ia-o-video-real", "publicidad-con-ia-ejemplos"],
    caso: { titulo: "El caso de Wellmax, contenido de marca hecho con IA", href: "/casos/wellmax" },
    video: {
      src: "/videos/resuelto-set-que-no-existe.mp4",
      poster: "/images/portfolio/posters/resuelto-set-que-no-existe.jpg",
      titulo: "El set que no existe, comercial de Resuelto hecho con IA",
      pie: "El set que no existe, un comercial nuestro hecho con IA.",
      href: "/casos",
    },
    secciones: [
      {
        h2: "Los cinco pasos para hacer un spot publicitario con IA",
        bloques: [
          { tipo: "h3", texto: "1. La idea y el guion" },
          {
            tipo: "p",
            texto:
              "Todo empieza por decidir qué tiene que recordar quien lo vea. Eso se escribe en una frase, y de ahí sale el guion, segundo a segundo. En 30 segundos entra una sola idea. Si hay tres, conviene hacer tres piezas.",
          },
          { tipo: "h3", texto: "2. El storyboard, toma por toma" },
          {
            tipo: "p",
            texto:
              "Cada toma del comercial se arma como imagen fija, con la luz, qué hace el personaje y dónde aparece el producto. También se decide el estilo visual. En esta etapa cambiar algo es rápido. Después obliga a rehacer tomas.",
          },
          { tipo: "h3", texto: "3. La generación con IA" },
          {
            tipo: "p",
            texto:
              "Cada toma se genera por separado y se repite hasta que calza con la anterior, con la misma cara, la misma ropa y el mismo producto. La IA cambia detalles entre una toma y otra, y un logo deformado basta para arruinar la pieza.",
          },
          { tipo: "h3", texto: "4. La edición, el color y el sonido" },
          {
            tipo: "p",
            texto:
              "Aquí deja de parecer una suma de clips. Se ajusta el ritmo, se iguala el color entre tomas y se construye el sonido con ambiente, efectos, música y locución.",
          },
          { tipo: "h3", texto: "5. Las versiones para cada canal" },
          {
            tipo: "p",
            texto:
              "El mismo spot sale en horizontal para TV y YouTube, y en vertical para reels y TikTok. Lo mejor es pensarlo desde el storyboard. Si una toma se arma solo para horizontal, al pasarla a vertical puede cortar la cara del personaje.",
          },
        ],
      },
      {
        h2: "Ejemplo de guion para un spot publicitario de 30 segundos",
        bloques: [
          {
            tipo: "p",
            texto:
              "Este ejemplo es inventado. Vende un termo y tiene una sola idea, que el café sigue caliente al final del día.",
          },
          {
            tipo: "tabla",
            titulo: "Guion de 30 segundos, toma por toma",
            cabeza: ["Segundos", "Qué se ve", "Qué se escucha"],
            filas: [
              ["0 a 5", "Amanece. Una ingeniera llena su termo y sale de casa.", "El café al caer y una puerta que se cierra."],
              ["5 a 12", "Mediodía en una obra. El termo sigue cerrado junto a su casco.", "Viento y máquinas."],
              ["12 a 20", "Cae la tarde y llueve. Ella sube a la camioneta, cansada.", "La lluvia sobre el techo."],
              ["20 a 26", "Abre el termo y sale vapor.", "Locutor: «Doce horas después»."],
              ["26 a 30", "El termo en primer plano, con el logo.", "Locutor: «Sigue caliente»."],
            ],
          },
          {
            tipo: "p",
            texto:
              "El locutor dice cinco palabras y las imágenes cuentan el resto. Con IA, cada fila se arma primero como imagen fija, con la misma ingeniera y el mismo termo. Para la versión de 6 segundos bastan el vapor y la frase final.",
          },
        ],
      },
      {
        h2: "¿Cuánto dura un spot publicitario?",
        bloques: [
          { tipo: "p", texto: "Depende de dónde va a salir. Para los anuncios de YouTube, la ayuda de Google Ads da estas medidas." },
          {
            tipo: "lista",
            items: [
              { t: "Bumper.", d: "Dura entre 5 y 6 segundos y no se puede omitir. Entra una imagen y una frase." },
              { t: "Anuncio que no se puede omitir.", d: "El máximo va de 15 a 60 segundos, según el tipo de campaña." },
              { t: "Anuncio que se puede omitir.", d: "No tiene un máximo, aunque Google recomienda menos de 3 minutos. La opción de saltarlo aparece a los 5 segundos, así que lo más importante va antes." },
            ],
          },
          { tipo: "p", texto: "Para televisión, pregúntale al canal qué duraciones acepta antes de cerrar el guion." },
        ],
      },
      {
        h2: "¿Qué IA es mejor para hacer anuncios publicitarios?",
        bloques: [
          { tipo: "p", texto: "Ninguna hace todo bien. En un spot nuestro trabajan varias a la vez, y la lista cambia cada pocos meses." },
          {
            tipo: "tabla",
            titulo: "Herramientas que usamos y para qué",
            cabeza: ["Parte del spot", "Herramientas"],
            filas: [
              ["Imágenes fijas de cada toma", "Nano Banana Pro"],
              ["Poner esas imágenes en movimiento", "Kling 3.0, Seedance 2.0, Higgsfield"],
              ["Voz y locución", "ElevenLabs"],
              ["Personas virtuales que hablan a cámara", "HeyGen"],
              ["Música", "Suno"],
              ["Edición y color", "DaVinci Resolve, CapCut Pro"],
            ],
            nota: "Antes de usar una pieza en publicidad, revisa que el plan de cada herramienta permita el uso comercial.",
          },
        ],
      },
      {
        h2: "Qué hace la IA y qué hace el equipo que dirige el spot",
        bloques: [
          {
            tipo: "p",
            texto:
              "La IA genera las imágenes, el movimiento y, si se quiere, la voz y la música. La idea, el guion, la selección de cada toma, la corrección del producto y la edición los dirige una persona. Con Wellmax, una marca de iluminación LED, hacemos con IA sus videos de producto y sus historias de marca. Nuestro equipo escribe el guion, selecciona y corrige.",
          },
          {
            tipo: "p",
            texto:
              "El spot es una parte de la campaña. En Resuelto el mismo equipo también define la estrategia, lleva los anuncios y te explica los resultados.",
          },
        ],
      },
      {
        h2: "¿Cuánto demora y cuánto cuesta un spot con IA?",
        bloques: [
          {
            tipo: "p",
            texto:
              "Depende de la cantidad de piezas, de la duración, de cuántos personajes hay y de si hablan a cámara, porque sincronizar los labios con la voz toma más intentos. Primero apruebas guion, storyboard y estilo visual, y en Resuelto la fecha de entrega va por escrito en la propuesta.",
          },
          {
            tipo: "p",
            texto: "En Resuelto un spot con IA parte de USD 1,500 más IGV. En la guía de precios ves qué incluye y cómo se compara con un spot tradicional.",
          },
        ],
      },
      {
        h2: "¿Cuándo no basta con la IA?",
        bloques: [
          {
            tipo: "lista",
            items: [
              { t: "Cuando lo que vende es una persona real.", d: "El testimonio de un cliente o la palabra de tu gerente se graban, y también lo hacemos. Una cara inventada diciendo que confía en ti no convence." },
              { t: "Cuando el producto tiene que verse exacto.", d: "Un plato de tu carta o el acabado de un mueble. Ahí conviene fotografiar el producto real y usar IA solo para el entorno." },
              { t: "Cuando todavía no hay idea.", d: "Generar es rápido y por eso tienta empezar por ahí. Primero va el guion." },
            ],
          },
        ],
      },
      {
        h2: "¿Hay que avisar que un video fue hecho con IA?",
        bloques: [
          {
            tipo: "p",
            texto:
              "En YouTube, sí, cuando el contenido parece real. La plataforma exige avisar si un video muestra una escena realista que no ocurrió, y tiene una opción para marcarlo al subirlo. No lo pide para contenido claramente irreal ni para retoques menores. Si lo vas a usar como anuncio pagado, revisa también las políticas de anuncios de cada plataforma, que pueden ser distintas.",
          },
          {
            tipo: "p",
            texto: "En nuestros spots te decimos siempre qué parte es generada y qué parte es real.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Puedo hacer yo mismo un spot con IA?",
        r: "Sí, y es buena forma de probar una idea para redes. Se complica cuando necesitas el mismo personaje en diez tomas, tu logo intacto y un sonido que acompañe. Si vas a pagar para difundirlo, calcula antes cuántas horas de trabajo te va a costar.",
      },
      {
        p: "¿Se nota que un spot fue hecho con IA?",
        r: "Se nota cuando no hubo dirección. Aparecen caras que cambian, manos raras y tomas que no se conectan. Se nota mucho menos cuando hay guion, storyboard y una edición cuidada.",
      },
      {
        p: "¿Sirve la IA para el video de un producto industrial?",
        r: "Sí, sobre todo para mostrar lo que una cámara no puede, como el interior de un equipo, un corte técnico o cómo encajan las partes de un sistema. Lo técnico lo tiene que revisar alguien de tu empresa antes de publicar.",
      },
    ],
    fuentes: [
      { nombre: "Ayuda de YouTube, cómo divulgar el uso de contenido alterado o generado por IA", url: "https://support.google.com/youtube/answer/14328491?hl=es-419", fecha: "consultado en diciembre de 2026" },
      { nombre: "Ayuda de Google Ads, acerca de los formatos de anuncios de video", url: "https://support.google.com/google-ads/answer/2375464?hl=es-419", fecha: "consultado en diciembre de 2026" },
    ],
  },
  {
    // Búsquedas de apoyo (Planificador, Perú, dic-2025 a nov-2026): agencia de
    // marketing 1.600, agencia de marketing digital 880. «Tercerizar marketing»
    // queda sin volumen leído: el tema lo eligió Roberth el 25-dic-2026.
    slug: "tercerizar-departamento-de-marketing",
    titulo: "¿Por qué hay empresas que tercerizan todo su departamento de marketing?",
    tituloSeo: "Tercerizar el marketing con una agencia, ¿conviene?",
    descripcion:
      "Por qué algunas empresas dejan todo su marketing a una agencia, qué dicen las encuestas, qué conviene conservar adentro y cuándo no hacerlo.",
    resumen: "En una encuesta de 2023 a grandes anunciantes de Estados Unidos, el 82 % tenía agencia propia y el 92 % también contrataba agencias externas. Vemos cuándo conviene cada camino.",
    respuesta:
      "Porque el marketing pide estrategia, diseño, video, web, SEO, anuncios, datos e inteligencia artificial, y reunir a todos esos especialistas en una planilla es difícil para muchas empresas. Por eso algunas prefieren tercerizar el marketing con una agencia que ya reúne esos perfiles. Otras hacen lo contrario. En una encuesta de 2023 a grandes anunciantes de Estados Unidos, el 82 % tenía agencia propia, y aun así el 92 % también contrataba agencias externas.",
    publicado: "2026-12-25",
    actualizado: "2026-12-25",
    servicio: "",
    tema: "Mercado y debate",
    cierre: {
      h2: "Conversemos sobre el marketing de tu empresa",
      texto: "Cuéntanos qué haces hoy con tu equipo y qué quieres lograr. Preparamos un plan estratégico con lo que haría nuestro equipo, lo que seguiría en el tuyo y cómo mediríamos los resultados. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["como-se-hace-un-spot-publicitario-con-ia", "cuanto-cuesta-una-pagina-web-en-peru"],
    video: {
      src: "/videos/vsl/vsl-12-home.mp4",
      poster: "/images/vsl/vsl-12-home.jpg",
      titulo: "El primer vistazo, video de Resuelto",
      pie: "El primer vistazo, el video de nuestra portada.",
      href: "/servicios",
    },
    secciones: [
      {
        h2: "¿De verdad las empresas están dejando su marketing a las agencias?",
        bloques: [
          {
            tipo: "p",
            texto:
              "No encontramos datos que digan que la mayoría lo haga. Entre los grandes anunciantes de Estados Unidos crece el camino contrario. En 2023, el 82 % de los miembros encuestados por la ANA, su asociación de anunciantes, tenía una agencia propia dentro de la empresa. En 2008 era el 42 %.",
          },
          {
            tipo: "p",
            texto:
              "Lo interesante es que casi ninguno trabaja solo. En esa misma encuesta, de 162 participantes, el 92 % seguía contratando agencias externas. Las dos razones principales fueron que el equipo interno no se daba abasto o que no tenía cierta especialidad.",
          },
          {
            tipo: "p",
            texto:
              "Las agencias tampoco se salvan de los recortes. En 2025, el 39 % de los directores de marketing consultados por Gartner planeaba gastar menos en ellas, y el mismo porcentaje planeaba gastar menos en personal. Ese año el presupuesto de marketing se mantuvo en 7.7 % de los ingresos, así que la presión fue para los dos lados.",
          },
          {
            tipo: "p",
            texto:
              "La encuesta de la ANA reúne a grandes anunciantes de Estados Unidos y ninguna de las dos mide el Perú. Una empresa mediana con una o dos personas en marketing parte de otra realidad. Lo que sigue es nuestra lectura como agencia, y ya sabes de qué lado estamos.",
          },
        ],
      },
      {
        h2: "Cuatro razones para trabajar con una agencia de marketing",
        bloques: [
          {
            tipo: "lista",
            items: [
              { t: "Un equipo completo.", d: "Una sola persona rara vez domina estrategia, diseño, video, programación, SEO y anuncios. Una buena agencia ya los tiene trabajando juntos." },
              { t: "Un solo responsable.", d: "Cuando la web la hace un proveedor, los anuncios otro y los videos un tercero, alguien de tu empresa termina coordinándolos. Con un solo equipo a cargo es más fácil que el mensaje y la medición sean los mismos en todos los canales." },
              { t: "Inteligencia artificial en el trabajo diario.", d: "Las herramientas cambian cada pocos meses. Una agencia que las usa todos los días ya sabe cuál sirve para cada tarea y qué debe revisar una persona." },
              { t: "Una mirada de afuera.", d: "Quien trabaja con varios rubros puede notar lo que adentro ya se da por hecho, como un producto que tu cliente todavía no entiende." },
            ],
          },
        ],
      },
      {
        h2: "Qué delegar y qué conservar dentro de tu empresa",
        bloques: [
          { tipo: "p", texto: "Tercerizar todo el departamento no significa desentenderse. Este es el reparto que recomendamos." },
          {
            tipo: "tabla",
            titulo: "Reparto recomendado entre la agencia y tu empresa",
            cabeza: ["Tema", "La agencia", "Tu empresa"],
            filas: [
              ["Estrategia", "La propone con datos", "Define los objetivos y la aprueba"],
              ["Presupuesto", "Recomienda dónde invertir", "Decide el monto"],
              ["Contenido, web y anuncios", "Los crea y los mejora", "Revisa que lo técnico sea correcto"],
              ["Ventas", "Consigue consultas y mide de dónde llegan", "Atiende, cotiza y cierra"],
              ["Cuentas, dominio y datos", "Trabaja con accesos de administrador", "Es la dueña de todo"],
            ],
          },
          {
            tipo: "p",
            texto:
              "Revisa bien la última fila antes de firmar. La cuenta de anuncios, el dominio, la web y la lista de contactos deben estar a nombre de tu empresa. Así puedes cambiar de agencia sin empezar de cero.",
          },
        ],
      },
      {
        h2: "¿Cuándo conviene más un equipo interno?",
        bloques: [
          {
            tipo: "lista",
            items: [
              { t: "Cuando el contenido sale todos los días desde tu operación.", d: "Una tienda que publica lo que llegó esta mañana necesita a alguien ahí." },
              { t: "Cuando nadie puede decidir ni responder.", d: "Si una aprobación tarda semanas, la agencia avanza a ciegas. Primero hace falta una persona a cargo, aunque sea a medio tiempo." },
              { t: "Cuando ya tienes un buen equipo.", d: "Ahí suele funcionar el modelo mixto. Tu equipo lleva el día a día y la agencia suma lo que falta, como un spot, una web o el SEO." },
            ],
          },
        ],
      },
      {
        h2: "Cómo empezar a tercerizar tu marketing sin perder el control",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              { t: "Elige un objetivo que se pueda medir.", d: "Por ejemplo, cuántas consultas quieres recibir al mes y de qué tipo de cliente." },
              { t: "Nombra a una persona de contacto.", d: "Alguien que conozca el negocio y pueda aprobar." },
              { t: "Revisa a nombre de quién está todo.", d: "Las cuentas, el dominio y los archivos editables, por escrito en el contrato." },
              { t: "Pide un reporte que se entienda.", d: "Debe decir qué se hizo, qué resultado dio y qué se va a cambiar." },
              { t: "Empieza por una parte.", d: "Con un proyecto o un canal ves cómo trabaja la agencia antes de entregarle todo el departamento." },
            ],
          },
        ],
      },
      {
        h2: "Tercerizar todo funciona si alguien decide dentro de tu empresa",
        bloques: [
          {
            tipo: "p",
            texto:
              "Creemos que se puede tercerizar toda la ejecución del marketing si en tu empresa queda una persona que decide. En Resuelto un mismo equipo hace la estrategia, los spots con IA, la web, el SEO y los anuncios, y te explica los resultados. Tú apruebas el plan y sigues siendo dueño de las cuentas y los datos.",
          },
          { tipo: "p", texto: "¿Y tú qué harías, armar un equipo propio o dejarle el departamento completo a una agencia? Cuéntanos tu caso por WhatsApp y lo conversamos." },
        ],
      },
    ],
    faq: [
      {
        p: "¿Qué significa tercerizar el marketing?",
        r: "Es contratar a una empresa externa para que haga una parte o todo el trabajo de marketing. También se le llama outsourcing de marketing. Puede ser un solo canal, como los anuncios, o el departamento completo.",
      },
      {
        p: "¿Es más barato que contratar un equipo?",
        r: "No siempre. Compara el costo completo de cada opción, con sueldos, beneficios, herramientas y capacitación de un lado, y la tarifa de la agencia más la inversión en anuncios del otro. En la encuesta de la ANA, el ahorro fue justamente la principal ventaja que los grandes anunciantes le ven a su equipo interno.",
      },
      {
        p: "¿Qué pasa si quiero cambiar de agencia?",
        r: "Si las cuentas, el dominio y los archivos están a nombre de tu empresa, la nueva agencia puede continuar el trabajo sin empezar de cero. Por eso conviene acordarlo antes de firmar.",
      },
    ],
    fuentes: [
      { nombre: "ANA, informe sobre agencias internas, 162 encuestados", url: "https://ana.net/content/show/id/79185", fecha: "mayo de 2023" },
      { nombre: "Chief Marketer, encuesta de presupuesto de marketing de Gartner, 402 encuestados", url: "https://www.chiefmarketer.com/gartner-39-of-cmos-plan-to-reduce-labor-costs-and-cut-agency-allocations", fecha: "mayo de 2025" },
    ],
  },
];

export const guiaPor = (slug: string) => GUIAS.find((g) => g.slug === slug);
export const guiasDe = (servicio: string) => GUIAS.filter((g) => g.servicio === servicio && !g.soloNoticias);

/** Minutos de lectura, a 200 palabras por minuto. */
export function minutosDe(g: Guia): number {
  const n = JSON.stringify([g.respuesta, g.secciones, g.faq]).split(/\s+/).length;
  return Math.max(2, Math.round(n / 200));
}

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export function fechaLarga(iso: string): string {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}
