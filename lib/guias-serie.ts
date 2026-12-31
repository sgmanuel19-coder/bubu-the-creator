// ============================================================
// Artículos de Noticias que salen de los videos de Resuelto (dic-2026).
// Mismas reglas que lib/guias.ts. `soloNoticias` evita que aparezcan en
// las páginas de servicio, que se deciden aparte.
// ============================================================
import type { Guia } from "./guias";

export const GUIAS_SERIE: Guia[] = [
  {
    slug: "marketing-con-ia-balance-2026",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "Marketing con IA, lo que cambió en 2026 y qué hacer en 2027",
    tituloSeo: "Marketing con IA, qué cambió en 2026 y qué hacer en 2027",
    descripcion: "Cinco cambios de 2026 en marketing con IA, con datos del Perú y del mundo, y un plan sencillo para decidir qué hacer en 2027.",
    resumen: "La gente ya investiga y compra con ayuda de la IA, y pocas empresas ven el retorno que esperaban. Cinco datos de 2026 para preparar tu 2027.",
    respuesta: "En 2026 el marketing con IA ya está en cómo se compra y en cómo se hace publicidad, pero no siempre da el resultado esperado. Solo el 30 % de los directores de marketing que encuestó la consultora Gartner obtuvo de la IA el retorno que esperaba. Si diriges una empresa mediana, para 2027 te conviene elegir uno o dos usos, medirlos y recién después sumar más. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo prepara la estrategia, produce las piezas y te explica los resultados.",
    servicio: "",
    tema: "Tendencias",
    cierre: {
      h2: "Qué recibes si preparamos contigo tu plan de 2027",
      texto: "Cuéntanos qué vendes, a quién y qué probaste este año. Preparamos un plan estratégico con los canales, las piezas y la forma de medir. El mismo equipo lo implementa, lo optimiza y te explica cada resultado. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["actualizacion-de-google-diciembre-2026", "tercerizar-departamento-de-marketing"],
    caso: { titulo: "Campañas en Google, Meta y TikTok, cómo las medimos", href: "/servicios/google-ads" },
    video: {
      src: "/videos/casos/hikaru.mp4",
      poster: "/videos/casos/hikaru.jpg",
      titulo: "La primera luz, video de Resuelto",
      pie: "La primera luz, nuestro video para presentar en el Perú una marca japonesa de iluminación.",
      href: "/casos",
    },
    secciones: [
      {
        h2: "La IA ya cambió cómo te buscan, te comparan y ven tus anuncios",
        bloques: [
          {
            tipo: "tabla",
            titulo: "Qué pasó y qué significa para ti",
            cabeza: ["Qué cambió", "El dato", "Qué puedes hacer"],
            filas: [
              ["Tu cliente investiga con IA", "47 % de los consumidores del Perú, según Google", "Que tu web diga con claridad qué vendes y a quién"],
              ["ChatGPT muestra anuncios", "OpenAI anunció en octubre su llegada al Perú", "Mirarlo como prueba, con un tope de gasto"],
              [
                "Hay más anuncios hechos con IA",
                "Casi dos de cada tres compradores de publicidad en video digital de Estados Unidos ya usan IA generativa para crear sus anuncios, según IAB",
                "Partir de una idea que solo tu marca pueda contar",
              ],
              [
                "Instagram y Facebook piden avisar",
                "Desde el 2 de diciembre, Meta ya no recomienda lo realista hecho con IA que detecta sin etiqueta",
                "Poner la etiqueta antes de publicar",
              ],
              ["El Perú ya tiene reglas", "Su reglamento de IA rige desde enero de 2026", "Revisar qué le toca a tu sector"],
            ],
            nota: "Las fuentes están al final. La lectura de cada dato es de Resuelto.",
          },
        ],
      },
      {
        h2: "En el Cyber Monday, las visitas desde la IA compraron más seguido que el resto",
        bloques: [
          {
            tipo: "p",
            texto: "Adobe midió las tiendas virtuales de Estados Unidos en el Cyber Monday de 2026. Las visitas que llegaron desde un asistente de IA crecieron 91 % en un año y terminaron en compra 72 % más seguido que las demás.",
          },
          {
            tipo: "p",
            texto: "Es otro mercado y una fecha de ofertas. Adobe tampoco dice qué parte del total representan esas visitas, así que todavía pueden ser pocas. Quien le preguntó antes a la IA puede llegar con la decisión más avanzada, y tu página tiene que responder rápido lo que le falta saber.",
          },
        ],
      },
      {
        h2: "Los equipos con mejores resultados terminan más usos de IA",
        bloques: [
          {
            tipo: "p",
            texto: "Gartner encuestó a 408 líderes de marketing entre julio y agosto de 2026. Solo el 30 % de los directores vio el retorno que esperaba. En promedio exploraban o aplicaban en parte siete de los nueve usos de IA consultados. Los equipos con mejor desempeño tenían 1.4 usos funcionando por completo y los demás, 0.6.",
          },
          {
            tipo: "p",
            texto: "La encuesta no demuestra que una cosa cause la otra. Aun así deja una idea práctica. Conviene terminar un uso, con su responsable y su medida, antes de abrir el siguiente.",
          },
        ],
      },
      {
        h2: "Un ejemplo de cómo medir, con el costo de cada conversación",
        bloques: [
          {
            tipo: "p",
            texto: "En las campañas de Livoltek, marca de equipos solares, en Meta Ads para Perú y Colombia, seguimos un dato que cualquier gerente entiende. Entre enero y abril de 2026, cada conversación por mensaje costó S/ 2.47 en promedio.",
          },
          {
            tipo: "p",
            texto: "Haz lo mismo con cualquier uso de IA. Anota cuánto cuesta hoy una consulta o cuántas horas toma una tarea, pruébalo tres meses y compara. En Resuelto el mismo equipo define la estrategia, crea las piezas con IA y cada mes traduce los datos a un reporte que entiendes.",
          },
        ],
      },
      {
        h2: "Un plan sencillo de marketing con IA para 2027",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              {
                t: "Enero, revisa cómo te encuentran.",
                d: "Pregunta por tu rubro en Google y en un asistente de IA, y corrige los datos viejos de tu web y de tu ficha de Google.",
              },
              { t: "Elige un solo uso para empezar.", d: "El que hoy te quita más tiempo o te hace perder consultas." },
              { t: "Escribe la guía de tu marca.", d: "Qué dices, cómo lo dices y qué no prometes." },
              { t: "Decide cómo medir.", d: "Consultas, ventas u horas recuperadas. Anota el número de hoy para poder comparar." },
              { t: "Revisa en tres meses.", d: "Si funcionó, súmale presupuesto o un segundo uso. Si no, cámbialo." },
            ],
          },
          { tipo: "p", texto: "Si lo haces con nosotros, apruebas cada etapa antes de que sigamos con la siguiente." },
        ],
      },
    ],
    faq: [
      {
        p: "¿Qué obligaciones tiene mi empresa en el Perú si usa IA?",
        r: "El reglamento de la Ley 31814 pide, entre otras cosas, informar a los usuarios y que una persona supervise los sistemas de riesgo alto. Desde setiembre de 2026 hay obligaciones específicas para salud, educación, justicia, seguridad, economía y finanzas. Los demás sectores tienen más plazo para cumplirlas. Comercio, por ejemplo, tiene hasta setiembre de 2027, según EY. Consulta tu caso con un abogado.",
      },
      {
        p: "¿Cuánto debería invertir una empresa mediana en marketing con IA?",
        r: "Empieza con un solo uso, ponle un tope y compara lo que costó con las consultas que trajo. Como referencia, en Resuelto un spot con IA parte de USD 1,500 más IGV, sin contar lo que inviertes en anuncios.",
      },
      {
        p: "¿Conviene hacerlo con mi equipo o con una agencia?",
        r: "Si tienes a alguien con tiempo y criterio para revisar, puedes empezar en casa. Una agencia ayuda cuando necesitas estrategia, producción y medición a la vez. También se pueden combinar.",
      },
    ],
    fuentes: [
      {
        nombre: "El Peruano, estudio de Google sobre IA y compras en el Perú",
        url: "https://elperuano.pe/noticia/306326-ia-en-el-peru-9-de-cada-10-internautas-ya-la-usan-para-realizar-sus-compras-online",
        fecha: "octubre de 2026",
      },
      {
        nombre: "The Agile Brand Guide, resumen de la encuesta de Gartner a 408 líderes de marketing, en inglés",
        url: "https://agilebrandguide.com/yesterdays-marketing-technology-ai-news-december-16-2026/",
        fecha: "16 de diciembre de 2026",
      },
      {
        nombre: "Adobe, resultados del Cyber Monday 2026 en Estados Unidos, en inglés",
        url: "https://news.adobe.com/news/2026/12/us-cyber-monday-hits-record",
        fecha: "diciembre de 2026",
      },
      {
        nombre: "IAB, informe de publicidad en video digital 2026, en inglés",
        url: "https://www.iab.com/news/business-outcomes-are-just-the-beginning/",
        fecha: "julio de 2026",
      },
      {
        nombre: "Andina, OpenAI amplía los anuncios de ChatGPT al Perú",
        url: "https://andina.pe/agencia/noticia-openai-amplia-los-anuncios-chatgpt-a-peru-y-asi-funciona-plataforma-1096815.aspx",
        fecha: "21 de octubre de 2026",
      },
      {
        nombre: "Meta, cambios en la etiqueta del contenido hecho con IA, en inglés",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
        fecha: "2 de diciembre de 2026",
      },
      {
        nombre: "Bloomberg Línea, nuevas reglas de Meta para el contenido con IA",
        url: "https://www.bloomberglinea.com/actualidad/instagram-dejara-de-recomendar-fotos-videos-y-audios-hechos-con-ia-sin-etiqueta-que-contenido-queda-afectado/",
        fecha: "3 de diciembre de 2026",
      },
      {
        nombre: "El Peruano, obligaciones exigibles del reglamento de IA",
        url: "https://elperuano.pe/noticia/304529-inteligencia-artificial-conoce-las-obligaciones-que-ya-son-exigibles-a-empresas-de-sectores-priorizados",
        fecha: "11 de setiembre de 2026",
      },
      {
        nombre: "EY Perú, reglamento de la ley de inteligencia artificial, vigencia y plazos",
        url: "https://www.ey.com/es_pe/technical/tax-alert/reglamento-ley-promueve-uso-inteligencia-artificial",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      { nombre: "Resuelto, campañas de Livoltek en Meta Ads", url: "https://www.resueltoagency.com/servicios/google-ads", fecha: "enero a abril de 2026" },
    ],
    soloNoticias: true,
  },
  {
    slug: "seo-y-geo-aparecer-en-la-ia",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "SEO y GEO, ¿te nombra la IA cuando preguntan por tu rubro?",
    tituloSeo: "SEO y GEO, cómo aparecer en las respuestas de la IA",
    descripcion: "Le hicimos diez veces la misma pregunta a la IA de Google y nombró a 20 empresas. Qué cambia entre SEO y GEO, y qué revisar en tu web.",
    resumen: "Le hicimos diez veces la misma pregunta a la IA de Google y nombró a 20 empresas distintas. Vemos de dónde saca lo que dice y qué revisar en tu web.",
    respuesta: "SEO y GEO buscan lo mismo, que te encuentre quien necesita lo que vendes. Con el SEO tu web aparece en los resultados de Google. Con el GEO buscas que herramientas como ChatGPT, Gemini o la IA de Google nombren a tu empresa cuando responden. Le hicimos diez veces la misma pregunta a la IA de Google y nombró a 20 empresas distintas. Si diriges una empresa mediana, conviene empezar por tu web, que sirve para las dos cosas. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo hace la estrategia, los contenidos y los reportes, y más abajo te mostramos cómo creció el número de contactos que una marca recibía desde buscadores.",
    servicio: "posicionamiento-seo",
    tema: "SEO e inteligencia artificial",
    cierre: {
      h2: "Un plan de SEO para que te encuentren en Google y en la IA",
      texto: "Cuéntanos qué vendes y a quién. Preparamos un plan estratégico con las palabras clave que usan tus clientes, las mejoras de tu web y los contenidos nuevos. El mismo equipo lo implementa y cada mes te explica qué significan los resultados para tu negocio. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["cuanto-cuesta-una-pagina-web-en-peru"],
    caso: { titulo: "El caso de Hexing Group, SEO, videos con IA y ferias para tres marcas", href: "/casos/hexing-group" },
    video: {
      src: "/videos/vsl/vsl-02-posicionamiento-seo.mp4",
      poster: "/images/vsl/vsl-02-posicionamiento-seo.jpg",
      titulo: "El libro sin portada, video de Resuelto",
      pie: "El libro sin portada, nuestro video sobre posicionamiento SEO.",
      href: "/servicios/posicionamiento-seo",
    },
    secciones: [
      {
        h2: "¿Qué diferencia hay entre SEO y GEO?",
        bloques: [
          {
            tipo: "p",
            texto: "Con el SEO buscas un buen puesto en la lista de resultados de Google. Con el GEO, siglas en inglés de optimización para motores generativos, buscas que la IA te mencione dentro de su respuesta. Quien pregunta puede decidir a quién llamar sin abrir ninguna web.",
          },
          {
            tipo: "p",
            texto: "Google no los separa. Su guía dice que prepararse para las respuestas con IA de su buscador sigue siendo SEO, porque usan los mismos sistemas que ordenan los resultados de siempre. Si alguien te ofrece GEO como un servicio aparte, pregúntale qué hará distinto.",
          },
          {
            tipo: "p",
            texto: "En el Perú, el 47 % de los consumidores ya usa IA para investigar productos antes de comprar, según un estudio de Google que publicó El Peruano. Y cuando Google muestra un resumen hecho con IA, la gente hace menos clic en los resultados. El centro de investigación Pew lo midió en Estados Unidos en marzo de 2025. Hubo clic en un resultado en el 8 % de las visitas a páginas de Google con resumen y en el 15 % de las visitas sin resumen.",
          },
        ],
      },
      {
        h2: "La IA de Google nombró a 20 empresas distintas en diez intentos",
        bloques: [
          {
            tipo: "p",
            texto: "El 25 de diciembre de 2026 abrimos el Modo IA, la opción de Google que responde como un chat, y escribimos «qué empresa de uniformes industriales me recomiendas en Lima». Lo repetimos diez veces sin iniciar sesión.",
          },
          {
            tipo: "tabla",
            titulo: "Qué respondió la IA en diez intentos",
            cabeza: ["Qué contamos", "Resultado"],
            filas: [["Empresas distintas que nombró", "20"], ["Veces que salió la más repetida", "6 de 10"], ["Respuestas sin ningún nombre", "1"]],
            nota: "Prueba de Resuelto con un rubro, en un día y en una sola herramienta. Otro día puede dar otros nombres.",
          },
          { tipo: "p", texto: "Una sola pregunta no alcanza para saber si la IA te conoce. Conviene repetirla y contar en cuántas respuestas sales." },
        ],
      },
      {
        h2: "En las respuestas vimos datos de fichas de Google, reseñas y una frase casi igual a la de una web",
        bloques: [
          {
            tipo: "p",
            texto: "Ese mismo día hicimos una pregunta por cada uno de otros cuatro rubros, que fueron grupos electrógenos, catering para empresas, transporte de carga y clínicas de salud ocupacional. También buscamos una clínica por su nombre. Encontramos tres pistas.",
          },
          {
            tipo: "lista",
            items: [
              {
                t: "Tu web.",
                d: "En una de las respuestas, la IA describió a una empresa de uniformes casi con las mismas palabras que Google muestra de su portada. Puede ser coincidencia, pero esa frase es la que conviene cuidar primero.",
              },
              { t: "Tu ficha de Google.", d: "En los cuatro rubros salieron datos como la calificación, la dirección o el horario." },
              {
                t: "Tus reseñas.",
                d: "La web de la clínica ofrece resultados el mismo día. El resumen de Google agregó que conviene confirmarlo, porque hay reseñas que hablan de demoras.",
              },
            ],
          },
          {
            tipo: "p",
            texto: "La prensa también aparece. La consultora ATTACH revisó en el Perú las respuestas de cinco herramientas de IA, y más de la mitad de las que citaban fuentes incluía al menos un medio. Del total de citas, los medios fueron del 19 al 21 % en ChatGPT y Claude, y del 7 al 8 % en las herramientas de Google. Si un medio de tu rubro habla de ti, enlázalo desde tu web.",
          },
        ],
      },
      {
        h2: "Cinco cambios que ayudan a que la IA entienda qué hace tu empresa",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              {
                t: "Di qué haces en la primera línea.",
                d: "Producto o servicio, zona y tipo de cliente, en texto y no dentro de una imagen. Por ejemplo, «fabricamos uniformes industriales para minería y construcción».",
              },
              { t: "Cambia los adjetivos por datos.", d: "Donde dice «amplia experiencia», escribe desde qué año y en qué rubros." },
              { t: "Responde lo que te preguntan por WhatsApp.", d: "Medidas, garantías, zonas de entrega. Es probable que le pregunten lo mismo a la IA." },
              { t: "Muestra tus casos y tus fotos.", d: "Google pide contenido con experiencia propia, que no repita lo que ya está en otras páginas." },
              { t: "Revisa tu ficha y tus reseñas.", d: "Que el nombre, la dirección y el teléfono sean iguales en tu web y en Google." },
            ],
          },
        ],
      },
      {
        h2: "Los contactos desde buscadores de una marca de energía pasaron de 3 a 18 al mes",
        bloques: [
          {
            tipo: "p",
            texto: "Es el trabajo que hicimos con la web de Livoltek en el Perú, una marca de equipos solares de Hexing Group. Entre mayo y agosto de 2025, los contactos comerciales que llegaron desde buscadores pasaron de 3 a 18 al mes, sin pagar anuncios en Google.",
          },
          {
            tipo: "p",
            texto: "En Resuelto un mismo equipo define las palabras clave, mejora la web, crea los contenidos y te explica los resultados. Recibes por escrito el diagnóstico de tu web y qué página responderá a cada búsqueda. Ese resultado es de buscadores. Todavía no tenemos uno medido en respuestas de IA, y cuando lo tengamos lo publicaremos aquí.",
          },
        ],
      },
      {
        h2: "Cómo medir si la IA nombra a tu empresa",
        bloques: [
          {
            tipo: "p",
            texto: "Escribe la pregunta que haría tu cliente, con rubro y ciudad. Hazla diez veces sin iniciar sesión. Anota cuántas veces sales, quién sale en tu lugar y qué dice de ti, y repítela cada mes con las mismas palabras.",
          },
          {
            tipo: "p",
            texto: "Para saber si eso te trae visitas está Search Console, la herramienta gratuita donde Google te muestra cómo le va a tu web en su buscador. Su informe de IA generativa cuenta cuántas veces apareciste en esas respuestas y cuántos clics recibiste. Si tu web tiene pocas apariciones, puede que todavía no lo veas. Tampoco incluye ChatGPT ni la app de Gemini.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿El GEO reemplaza al SEO?",
        r: "No. Google explica que sus respuestas con IA se apoyan en los mismos sistemas de su buscador, así que una web bien trabajada en SEO ya tiene parte del camino hecho.",
      },
      {
        p: "¿Hay algún truco de GEO que funcione?",
        r: "El estudio de 2023 que le puso nombre probó cambios en el texto de las fuentes, sobre todo en un buscador con IA armado para el experimento. Citar fuentes, sumar cifras e incluir frases textuales ayudó a aparecer más. Repetir palabras clave no funcionó. Google dice que no necesitas nada especial para sus respuestas con IA.",
      },
      {
        p: "¿Se puede garantizar que la IA nombre a mi empresa?",
        r: "No. En nuestra prueba la lista cambió en cada intento. Lo que se puede hacer es darle información clara, corregir los datos viejos y medir cada mes.",
      },
      {
        p: "¿Cuánto cuesta trabajar el SEO de mi web?",
        r: "Depende de cuántas páginas tienes y de cuántas búsquedas quieres cubrir, por eso se cotiza después del diagnóstico. Si primero necesitas una web nueva, en Resuelto una web corporativa con una página por servicio parte de USD 1,200 más IGV.",
      },
    ],
    fuentes: [
      {
        nombre: "Google, guía para aparecer en sus funciones con IA",
        url: "https://developers.google.com/search/docs/appearance/ai-features?hl=es-419",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      {
        nombre: "El Peruano, estudio de Google sobre IA y compras en el Perú, la nota no publica la muestra",
        url: "https://elperuano.pe/noticia/306326-ia-en-el-peru-9-de-cada-10-internautas-ya-la-usan-para-realizar-sus-compras-online",
        fecha: "octubre de 2026",
      },
      {
        nombre: "Pew Research Center, 900 adultos de Estados Unidos, datos de marzo de 2025",
        url: "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/",
        fecha: "julio de 2025",
      },
      {
        nombre: "El Peruano, Barómetro ATTACH IA 2026",
        url: "https://elperuano.pe/notas-suplemento/articulo/243-el-poder-de-una-marca-en-la-ia",
        fecha: "diciembre de 2026",
      },
      {
        nombre: "Google, informe de IA generativa de Search Console",
        url: "https://support.google.com/webmasters/answer/16984139?hl=es-419",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      { nombre: "Aggarwal y otros, estudio GEO, presentado en KDD 2024", url: "https://arxiv.org/abs/2311.09735", fecha: "noviembre de 2023" },
    ],
    soloNoticias: true,
  },
  {
    slug: "actualizacion-de-google-diciembre-2026",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "Actualización de Google de diciembre, qué revisar si bajaron tus visitas",
    tituloSeo: "Actualización de Google de diciembre 2026, qué revisar",
    descripcion: "Google terminó el 18 de diciembre un cambio grande en su buscador y ya anunció otro. Cómo saber si afectó a tu web y qué hacer.",
    resumen: "Google cambió su buscador entre el 2 y el 18 de diciembre de 2026 y ya anunció otra actualización. Vemos cómo saber si afectó a tu web.",
    respuesta: "La actualización de Google de diciembre de 2026 empezó el 2 y terminó el 18. Es un cambio amplio en cómo el buscador ordena las páginas y puede mover las visitas de tu web sin que hayas tocado nada. Google ya anunció otra para enero. Si diriges una empresa que recibe clientes desde Google, conviene mirar los datos antes de cambiar algo, porque una bajada en Navidad también puede deberse a las fiestas. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo hace la estrategia de SEO, mejora la web, crea los contenidos y te explica los reportes, para que recibas más visitas desde Google.",
    servicio: "posicionamiento-seo",
    tema: "Novedades de Google",
    cierre: {
      h2: "Un diagnóstico para saber qué frena a tu web en Google",
      texto: "Cuéntanos qué vendes y qué cambió en tus visitas. Preparamos un plan estratégico con las páginas que conviene mejorar, las palabras clave de tus clientes y los contenidos que faltan. El mismo equipo lo implementa y cada mes te explica qué significan los datos. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["seo-y-geo-aparecer-en-la-ia", "marketing-con-ia-balance-2026"],
    video: {
      src: "/videos/vsl/vsl-03-diseno-paginas-web.mp4",
      poster: "/images/vsl/vsl-03-diseno-paginas-web.jpg",
      titulo: "La puerta pintada, video de Resuelto",
      pie: "La puerta pintada, nuestro video sobre por qué hay webs bonitas que nadie encuentra.",
      href: "/servicios/diseno-paginas-web",
    },
    secciones: [
      {
        h2: "Qué es una actualización de Google y por qué mueve tus visitas",
        bloques: [
          {
            tipo: "p",
            texto: "Varias veces al año Google revisa cómo decide qué páginas mostrar primero. Lo compara con actualizar una lista de restaurantes favoritos. Aparecen locales nuevos, algunos suben y otros bajan, sin que los que bajaron sean malos.",
          },
          {
            tipo: "p",
            texto: "Eso quiere decir que no es un castigo a tu web. Google dice que estos cambios no apuntan a sitios concretos y que la mayoría de webs ni lo nota.",
          },
          {
            tipo: "p",
            texto: "La de diciembre mejora cómo el buscador entiende las preguntas largas y complejas, y también los resultados personalizados para quien los tiene activados. Según el aviso de Google, la de enero cambiará cómo evalúa el contenido, incluido qué tan actual es, sobre todo en preguntas largas y complejas. Nuestra recomendación es que tus páginas principales respondan con detalle y estén al día.",
          },
        ],
      },
      {
        h2: "Las fechas que necesitas para comparar tus visitas",
        bloques: [
          {
            tipo: "tabla",
            titulo: "Actualizaciones de Google a fines de 2026",
            cabeza: ["Actualización", "Fechas"],
            filas: [
              ["Principal de noviembre", "Del 10 al 24 de noviembre"],
              ["Principal de diciembre", "Del 2 al 18 de diciembre"],
              ["Contra el spam", "Del 8 al 9 de diciembre"],
              ["Principal de enero de 2027", "Anunciada, todavía sin fecha"],
            ],
            nota: "Según el panel de estado de Google. El panel cuenta la de diciembre desde el 24 de noviembre, que fue el día del aviso.",
          },
          {
            tipo: "p",
            texto: "Google recomienda esperar una semana completa después del final y compararla con una semana anterior al inicio. Esta vez es más difícil. La semana siguiente incluye Navidad y la anterior, el Black Friday. Compara varias semanas y no saques conclusiones de una sola.",
          },
        ],
      },
      {
        h2: "Cómo saber si la bajada viene de Google o de las fiestas",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              { t: "Entra a Search Console.", d: "Es la herramienta gratuita donde Google te muestra cuántas veces apareces y cuántos clics recibes." },
              {
                t: "Mira la posición y las impresiones.",
                d: "Las impresiones son las veces que apareciste. Si tu posición sigue igual y cayeron las impresiones, puede que esos días buscara menos gente. Si las dos siguen igual y bajaron los clics, revisa cómo se ve ahora la página de resultados.",
              },
              { t: "Revisa página por página.", d: "Una bajada en una sola página se trabaja distinto a una caída en toda la web." },
              { t: "Separa tu marca del resto.", d: "Quien busca tu nombre ya te conoce. Fíjate en las búsquedas de lo que vendes." },
              { t: "Anota lo que cambiaste.", d: "Un rediseño o una página borrada en esas fechas también explica una caída." },
            ],
          },
        ],
      },
      {
        h2: "Qué hacer si tu web perdió posiciones de verdad",
        bloques: [
          {
            tipo: "p",
            texto: "Si pasaste del puesto 2 al 4, Google recomienda no tomar medidas drásticas. Si caíste del 4 al 29, recomienda revisar a fondo todo el sitio, no solo una página, y empezar a comparar por las más afectadas.",
          },
          {
            tipo: "lista",
            items: [
              { t: "Mejora la respuesta.", d: "Datos concretos, fotos propias, precios o rangos si los publicas y las preguntas que te hacen tus clientes." },
              { t: "Ordena la página.", d: "Que se entienda en el celular qué vendes, para quién y cómo contactarte." },
              { t: "Evita los arreglos rápidos.", d: "Google aconseja no quitar cosas solo porque alguien lo recomendó. Borrar contenido es el último recurso." },
            ],
          },
          { tipo: "p", texto: "Los resultados tardan. Google habla de unos días para algunos cambios y de varios meses para otros." },
        ],
      },
      {
        h2: "Las visitas desde buscadores a una web pasaron de 139 en mayo a 300 en agosto",
        bloques: [
          {
            tipo: "p",
            texto: "Es la web de Livoltek en el Perú, una marca de equipos solares, en 2025 y sin pagar anuncios en Google. El dato sale del reporte que cerramos en setiembre de ese año. La medición empezó el 4 de mayo, así que ese primer mes está casi completo. En esos meses trabajamos su SEO. Entre junio y julio Google también hizo una actualización principal, por eso no atribuimos todo el cambio a una sola causa. Haz lo mismo con tu web y anota qué cambiaste tú y qué cambió Google.",
          },
          {
            tipo: "p",
            texto: "En Resuelto el mismo equipo hace el diagnóstico, mejora la web, crea los contenidos y cada mes traduce los datos a un reporte que entiendes. Recibes por escrito qué página responderá a cada búsqueda.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Cuándo es la próxima actualización de Google?",
        r: "Google anunció el 16 de diciembre la de enero de 2027, pero todavía no publicó la fecha. Cuando empiece aparecerá en su panel de estado.",
      },
      {
        p: "¿Tengo que cambiar mi web por cada actualización?",
        r: "No. Google dice que la mayoría de webs no debe preocuparse. Conviene actuar cuando ves una caída grande que se mantiene varias semanas.",
      },
      {
        p: "¿Una agencia puede garantizar que recupere mi posición?",
        r: "No. Ninguna agencia controla el buscador, y el propio Google aclara que mejorar una página no asegura un resultado. Lo que sí se puede asegurar es el trabajo y medirlo cada mes.",
      },
    ],
    fuentes: [
      {
        nombre: "Google, panel de estado de la Búsqueda, en inglés",
        url: "https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      {
        nombre: "Google, qué son las actualizaciones principales y qué hacer",
        url: "https://developers.google.com/search/docs/appearance/core-updates?hl=es-419",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      {
        nombre: "Search Engine Journal, final de la actualización de diciembre, en inglés",
        url: "https://www.searchenginejournal.com/google-december-2026-core-update-complete/602140/",
        fecha: "18 de diciembre de 2026",
      },
    ],
    soloNoticias: true,
  },
  {
    slug: "publicidad-con-ia-ejemplos",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "Publicidad con IA, ejemplos de tres campañas y qué aprender de cada una",
    tituloSeo: "Publicidad con IA, ejemplos de tres campañas conocidas",
    descripcion: "Tres ejemplos de publicidad con IA, de Coca-Cola, Toys R Us y Heinz, con lo que rescatamos, lo que se criticó y qué usar en tu marca.",
    resumen: "Coca-Cola, Toys R Us y Heinz hicieron publicidad con IA y no les fue igual. Vemos qué rescatamos, qué se criticó y qué puedes usar en tu marca.",
    respuesta: "La publicidad con IA te permite producir un comercial sin rodaje, pero corres el riesgo de que se hable de la herramienta y no de tu producto. Le pasó a Toys R Us. Al comercial navideño con IA de Coca-Cola también lo criticaron, y aun así sacó la nota máxima cuando la empresa System1 lo probó con público. Para nosotros, la publicidad con IA rinde más cuando la marca ya tiene una idea clara. Si diriges el marketing de una empresa, estos ejemplos te ayudan a decidir cómo usarla. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo hace la idea, produce las piezas y te explica los resultados.",
    servicio: "spot-publicitario-ia",
    tema: "Análisis de campañas",
    cierre: {
      h2: "Qué recibes si nos encargas tu publicidad con IA",
      texto: "Cuéntanos qué vendes y qué quieres que recuerden de tu marca. Preparamos un plan estratégico con la idea, el spot y las piezas para cada canal. El mismo equipo lo produce con IA, lo publica y te explica los resultados. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["cuanto-cuesta-un-spot-publicitario"],
    caso: { titulo: "El caso de WIN Internet, contenido para TikTok con +2.5M vistas al año", href: "/casos/win-internet" },
    video: {
      src: "/videos/casos/acceso-smart.mp4",
      poster: "/videos/casos/acceso-smart.jpg",
      titulo: "Comercial con IA para Acceso Smart Perú",
      pie: "Un comercial con IA que hicimos para Acceso Smart Perú.",
      href: "/casos",
    },
    secciones: [
      {
        h2: "Coca-Cola recibió críticas y también la nota máxima en las pruebas con público",
        bloques: [
          {
            tipo: "p",
            texto: "Desde 2024, Coca-Cola rehace con IA su comercial navideño de los camiones con luces. Recibió críticas por quitarle calidez a un clásico. System1, una empresa que mide las emociones que provoca un anuncio, le dio 5.9 estrellas en 2024, el máximo de su escala, y en 2026 volvió a darle esa nota.",
          },
          {
            tipo: "p",
            texto: "Ese año, nueve de los doce anuncios navideños mejor puntuados del Reino Unido llegaron a la nota máxima. El de Coca-Cola quedó primero por desempate y fue el único de esa lista hecho con IA generativa. La propia System1 explica el resultado por las décadas que la marca lleva usando los mismos camiones y la misma música, más que por la tecnología.",
          },
          {
            tipo: "p",
            texto: "Quienes más comentan no siempre representan a tu público. Muéstrales el anuncio a diez clientes antes de publicarlo y pregúntales qué entendieron.",
          },
        ],
      },
      {
        h2: "Toys R Us sorprendió por la herramienta y le discutieron el resultado",
        bloques: [
          {
            tipo: "p",
            texto: "En junio de 2024 la juguetería presentó en Cannes un video sobre el origen de la marca, hecho con Sora, la herramienta de video de OpenAI. Hubo decenas de publicaciones en contra, con millones de vistas. Varios artistas dijeron que les quitaba trabajo y otros, que las imágenes se veían extrañas.",
          },
          {
            tipo: "p",
            texto: "La empresa lo consideró una prueba exitosa. No encontramos datos públicos de cuánto vendió, así que no se puede decir si funcionó. Sí se ve un riesgo. Buena parte de la conversación fue sobre la IA y no sobre los juguetes.",
          },
        ],
      },
      {
        h2: "Heinz usó la IA para mostrar algo que ya era suyo",
        bloques: [
          {
            tipo: "p",
            texto: "En 2022 Heinz le pidió a DALL-E 2, una IA que crea imágenes, dibujos de kétchup sin nombrar la marca. Muchas veces salió una botella parecida a la suya, y con esas imágenes hizo la campaña.",
          },
          {
            tipo: "p",
            texto: "La marca escogió qué mostrar, de modo que no es un experimento científico. La idea se entiende en segundos y solo la podía contar ella. Haz la prueba con tus últimas publicaciones. Tapa el logo y mira si todavía se reconoce que son tuyas.",
          },
        ],
      },
      {
        h2: "Lo que puedes usar en tu próxima campaña con IA",
        bloques: [
          {
            tipo: "tabla",
            titulo: "Qué tomar de cada ejemplo",
            cabeza: ["Campaña", "Qué rescatamos", "Qué hacer en tu marca"],
            filas: [
              ["Coca-Cola", "Elementos que la gente ya conoce", "Repite tu color, tu personaje o tu música en cada pieza"],
              ["Toys R Us", "La herramienta le dio conversación", "Que se hable de tu producto antes que de la herramienta"],
              ["Heinz", "Una idea que solo podía ser suya", "Pregúntate si tu competencia podría firmar el mismo anuncio"],
            ],
            nota: "Lectura de Resuelto. No participamos en ninguna de las tres campañas.",
          },
        ],
      },
      {
        h2: "Si tu marca ya tiene un personaje, puede protagonizar tu comercial con IA",
        bloques: [
          {
            tipo: "p",
            texto: "Con WIN Internet trabajamos desde hace más de tres años. Hicimos su comercial con IA para el Mundial con Fibrín, el personaje de la marca, que también aparece en otras piezas. Además creamos el contenido de su TikTok, que suma más de 2.5 millones de vistas al año sin pagar anuncios, dato de 2026.",
          },
          {
            tipo: "p",
            texto: "El mismo equipo hace la idea, el guion y la producción con IA. Tú apruebas el guion y las imágenes de cada escena antes de producir, así que los cambios se hacen cuando todavía son fáciles.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Cuánto cuesta hacer publicidad con IA?",
        r: "En Resuelto un spot con IA parte de USD 1,500 más IGV. Incluye la idea, el guion, la producción, el sonido y las versiones para TV y redes. La inversión para difundirlo va aparte.",
      },
      {
        p: "¿Hay que avisar que un anuncio se hizo con IA?",
        r: "Si parece real, conviene decirlo siempre. Desde el 2 de diciembre de 2026, Instagram y Facebook ya no recomiendan a quienes no te siguen las publicaciones realistas hechas con IA que detectan sin etiqueta. Los anuncios pagados pueden tener reglas propias, así que revisa las de cada plataforma.",
      },
      {
        p: "¿La gente rechaza la publicidad hecha con IA?",
        r: "Depende del anuncio. Coca-Cola tuvo críticas y a la vez la nota máxima en las pruebas con público. Por eso recomendamos probar el tuyo con clientes reales.",
      },
    ],
    fuentes: [
      {
        nombre: "System1, ranking de anuncios navideños 2026 del Reino Unido, en inglés",
        url: "https://system1group.com/blog/ai-overtakes-handmade-in-the-2026-uk-christmas-ad-charts",
        fecha: "diciembre de 2026",
      },
      {
        nombre: "Adweek, el comercial navideño con IA de Coca-Cola, en inglés",
        url: "https://www.adweek.com/creativity/how-coca-colas-ai-holiday-ad-went-from-praise-to-rage/",
        fecha: "diciembre de 2024",
      },
      {
        nombre: "NBC News, el video con IA de Toys R Us, en inglés",
        url: "https://www.nbcnews.com/tech/internet/toys-r-us-ai-video-ad-controversy-explained-commercial-rcna159030",
        fecha: "junio de 2024",
      },
      {
        nombre: "Muse by Clios, la campaña de Heinz con IA, en inglés",
        url: "https://musebyclios.com/advertising/asked-to-draw-ketchup-even-a-i-chose-heinz/",
        fecha: "julio de 2022",
      },
      {
        nombre: "Meta, cambios en la etiqueta del contenido hecho con IA, en inglés",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
        fecha: "2 de diciembre de 2026",
      },
      {
        nombre: "TechCrunch, Instagram y el contenido realista con IA sin etiqueta, en inglés",
        url: "https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/",
        fecha: "2 de diciembre de 2026",
      },
    ],
    soloNoticias: true,
  },
  {
    slug: "video-con-ia-o-video-real",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "¿Video con IA o video real? Cuál le conviene a tu empresa",
    tituloSeo: "Video con IA o video real, cuál le conviene a tu empresa",
    descripcion: "Cuándo conviene un video con IA, cuándo grabar lo real y qué videos debes etiquetar en Instagram, YouTube y TikTok.",
    resumen: "Hay productos que se explican mejor con IA y negocios donde el cliente quiere ver lo real. Te damos una pregunta para decidir y las reglas de etiquetado.",
    respuesta: "Entre un video con IA o video real, elige según lo que tu cliente necesita ver. La IA conviene cuando lo que vendes es difícil de grabar, como el interior de una máquina, un sistema de energía o un catálogo grande. Grabar conviene cuando te eligen por tu local, tu comida o tu gente. Muchas empresas medianas necesitan los dos. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo hace la estrategia, produce las dos partes y te explica los resultados. Y hay algo nuevo que revisar antes de publicar. Desde el 2 de diciembre de 2026, Instagram y Facebook ya no recomiendan el contenido realista hecho con IA que detectan sin etiqueta.",
    servicio: "spot-publicitario-ia",
    tema: "Proceso y herramientas",
    cierre: {
      h2: "Qué recibes si nos encargas tus videos",
      texto: "Cuéntanos qué vendes y qué le cuesta entender a tu cliente. Preparamos un plan estratégico que define qué se produce con IA, qué se graba y dónde se publica cada pieza. El mismo equipo lo realiza y te explica los resultados. Te respondemos en 1 día hábil.",
    },
    relacionadas: ["cuanto-cuesta-un-spot-publicitario"],
    caso: { titulo: "El caso de Redondos, campaña navideña con +2.5M vistas", href: "/casos/redondos" },
    video: {
      src: "/videos/casos/livoltek-hexing.mp4",
      poster: "/videos/casos/livoltek-hexing.jpg",
      titulo: "Video con IA para Livoltek",
      pie: "Un video con IA que hicimos para Livoltek, marca de equipos solares.",
      href: "/casos/livoltek",
    },
    secciones: [
      {
        h2: "La pregunta que decide entre video con IA y video real",
        bloques: [
          {
            tipo: "p",
            texto: "Pregúntate si tu cliente se sentiría engañado al enterarse de que el video es IA. Si la respuesta es sí, graba lo real. Si solo quería entender cómo funciona algo, la IA sirve.",
          },
          {
            tipo: "tabla",
            titulo: "Qué conviene según lo que vendes",
            cabeza: ["Si vendes", "Conviene", "Por qué"],
            filas: [
              ["Maquinaria, energía o software", "Video con IA", "Muestra por dentro lo que una cámara no alcanza"],
              ["Muchos productos parecidos", "Video con IA a partir de buenas fotos", "Permite un video por producto"],
              ["Un proyecto que todavía está en planos", "Video con IA, dicho con claridad", "Aún no hay nada que grabar"],
              ["Un restaurante, una clínica o un taller", "Video real", "El cliente quiere ver el lugar y a quién lo va a atender"],
              ["Un servicio con clientes contentos", "Video real del cliente e IA para explicar", "El testimonio tiene que ser de una persona que existe"],
            ],
            nota: "Recomendación de Resuelto.",
          },
        ],
      },
      {
        h2: "La gente quiere saber si una imagen se hizo con IA",
        bloques: [
          {
            tipo: "p",
            texto: "Getty Images reunió encuestas a más de 30,000 adultos de 25 países, hechas entre julio de 2022 y setiembre de 2023. Casi el 90 % quería saber si una imagen fue creada con IA. Getty vende fotos, así que tiene interés en el tema, y desde entonces la IA mejoró mucho. El pedido sigue siendo razonable, y nuestra recomendación es decirlo a tiempo.",
          },
        ],
      },
      {
        h2: "Qué videos con IA debes etiquetar en Instagram, YouTube y TikTok",
        bloques: [
          {
            tipo: "p",
            texto: "Meta anunció el 2 de diciembre de 2026 que las fotos, los videos y los audios realistas hechos o muy editados con IA deben llevar etiqueta en Instagram y Facebook. Desde ese día, si Meta detecta que no la llevan, quedan fuera de las recomendaciones de las dos redes, que es donde te descubre quien todavía no te sigue. Meta aclara que poner la etiqueta no reduce el alcance.",
          },
          {
            tipo: "lista",
            items: [
              { t: "Sí se etiqueta.", d: "Una persona, un lugar o una escena que parece real y se hizo con IA. YouTube y TikTok también lo piden." },
              { t: "No hace falta en Instagram ni en YouTube.", d: "Dibujos animados, escenas claramente fantásticas y retoques menores, como corregir el color." },
              { t: "Si te equivocaste.", d: "Meta te avisa. Puedes agregar la etiqueta o pedir una revisión para volver a aparecer." },
            ],
          },
          { tipo: "p", texto: "Las reglas cambian seguido. Revisa la ayuda de cada plataforma antes de una campaña grande." },
        ],
      },
      {
        h2: "Grabar sirvió para mostrar a una persona y la IA para explicar un sistema de energía",
        bloques: [
          {
            tipo: "p",
            texto: "En la campaña navideña de Redondos, un trabajo de nuestro equipo antes de Resuelto, grabamos video real con un medallista olímpico, porque ahí lo que importa es la persona. La campaña incluyó el sorteo de un calendario de adviento, y el video central pasó de 150 mil vistas y 5,000 comentarios en 24 horas.",
          },
          {
            tipo: "p",
            texto: "Para Livoltek, que vende equipos solares, elegimos la IA. Hicimos un video que muestra juntos el equipo que convierte la energía, la batería que la guarda y el medidor que la registra, y explica conceptos que no se ven a simple vista. Quedó como herramienta para su equipo de ventas, en reuniones y presentaciones.",
          },
        ],
      },
      {
        h2: "Tres señales de que tu marca ya puede usar video con IA",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              { t: "Lo que vendes es difícil de grabar.", d: "Por tamaño, por lugar o porque lo importante pasa por dentro." },
              { t: "Tu catálogo cambia seguido.", d: "Con buenas fotos de cada producto se pueden hacer videos sin montar una sesión para cada uno." },
              {
                t: "Vendes en más de un país.",
                d: "Se pueden preparar versiones en otro idioma a partir de las mismas escenas. Si alguien habla a cámara, esa parte se ajusta.",
              },
            ],
          },
          {
            tipo: "p",
            texto: "Con una sola ya vale la pena evaluarlo. En Resuelto apruebas el guion y las imágenes de cada escena antes de producir, y siempre te decimos qué partes se hicieron con IA.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Cuánto cuesta un video con IA?",
        r: "Depende de la duración, los personajes y las versiones. Como referencia, un spot publicitario con IA en Resuelto parte de USD 1,500 más IGV, sin contar lo que inviertes en anuncios.",
      },
      {
        p: "¿Se puede mezclar video real con IA en una misma pieza?",
        r: "Sí. Puedes grabar a tu equipo o a tu cliente y usar IA para mostrar lo que no se ve, como el interior de una máquina. Si la parte con IA parece real, lleva etiqueta.",
      },
      {
        p: "¿Se puede hacer un testimonio con una persona creada con IA?",
        r: "No lo recomendamos. Una persona digital puede presentar tu producto, con su etiqueta. Un testimonio tiene que venir de un cliente real.",
      },
    ],
    fuentes: [
      {
        nombre: "Meta, cambios en la etiqueta del contenido hecho con IA, en inglés",
        url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/",
        fecha: "2 de diciembre de 2026",
      },
      {
        nombre: "Bloomberg Línea, nuevas reglas de Meta para el contenido con IA",
        url: "https://www.bloomberglinea.com/actualidad/instagram-dejara-de-recomendar-fotos-videos-y-audios-hechos-con-ia-sin-etiqueta-que-contenido-queda-afectado/",
        fecha: "3 de diciembre de 2026",
      },
      {
        nombre: "TechCrunch, Instagram y el contenido realista con IA sin etiqueta, en inglés",
        url: "https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/",
        fecha: "2 de diciembre de 2026",
      },
      {
        nombre: "YouTube, uso de contenido creado con IA",
        url: "https://support.google.com/youtube/answer/14328491?hl=es-419",
        fecha: "consultada el 31 de diciembre de 2026",
      },
      {
        nombre: "TikTok, normas sobre contenido generado con IA, en inglés",
        url: "https://www.tiktok.com/safety/en/policies-and-engagement/integrity-authenticity",
        fecha: "vigentes desde el 24 de setiembre de 2026",
      },
      {
        nombre: "Getty Images, informe sobre confianza e IA, en inglés",
        url: "https://newsroom.gettyimages.com/en/getty-images/nearly-90-of-consumers-want-transparency-on-ai-images-finds-getty-images-report",
        fecha: "abril de 2024",
      },
    ],
    soloNoticias: true,
  },
  {
    slug: "stand-en-ferias-atraer-visitantes",
    publicado: "2026-12-31",
    actualizado: "2026-12-31",
    titulo: "Stand en ferias, cómo lograr que la gente se detenga en el tuyo",
    tituloSeo: "Stand en ferias, ideas para que la gente se detenga",
    descripcion: "Qué hacer para que la gente se detenga en tu stand en una feria, qué ideas usar según tu producto y qué medir al terminar.",
    resumen: "Muchos van a una feria a descubrir productos nuevos. Vemos cuatro ideas para que se detenga en tu stand y qué medir después.",
    respuesta: "Para que la gente se detenga en tu stand en una feria, dale algo que hacer con tu producto. Puede ser una demostración, un videojuego corto o una prueba. En una encuesta de 2025 a asistentes de ferias y congresos, casi 1 de cada 4 no probó ningún producto en su evento más importante. En Resuelto, agencia de marketing y publicidad con IA, un mismo equipo hace la estrategia, el videojuego, los videos, la cobertura y el reporte para empresas que venden productos técnicos.",
    servicio: "videojuegos-a-medida",
    tema: "Ferias y eventos",
    cierre: {
      h2: "Un plan para que tu stand atraiga visitas y deje contactos",
      texto: "Cuéntanos en qué feria participas y qué quieres vender. Preparamos un plan estratégico con la experiencia para tu stand, los videos y la forma de medir cada conversación. El mismo equipo lo produce, cubre la feria y te explica los resultados. Te respondemos en 1 día hábil.",
    },
    relacionadas: [],
    caso: { titulo: "El caso de Livoltek, video con IA, cobertura de feria y videojuego", href: "/casos/livoltek" },
    video: {
      src: "/videos/vsl/vsl-07-videojuegos-a-medida.mp4",
      poster: "/images/vsl/vsl-07-videojuegos-a-medida.jpg",
      titulo: "Insert coin, video de Resuelto",
      pie: "Insert coin, nuestro video sobre por qué nadie se detiene en algunos stands.",
      href: "/servicios/videojuegos-a-medida",
    },
    secciones: [
      {
        h2: "A una feria se va a descubrir, y probar pesa al evaluar",
        bloques: [
          {
            tipo: "p",
            texto: "La empresa de eventos Freeman encuestó a 1,022 asistentes de ferias y congresos. El 58 % dijo que uno de sus principales objetivos comerciales era descubrir productos o soluciones nuevas. Las pocas oportunidades de probar fueron el problema más elegido al evaluar productos, y el 44 % lo puso entre los tres principales.",
          },
          {
            tipo: "p",
            texto: "Quedarse sin probar tiene un costo para la marca. Entre quienes no probaron nada, el 42 % dijo que eso lo hace más propenso a preferir a otros proveedores.",
          },
          {
            tipo: "p",
            texto: "Freeman organiza eventos, así que el tema le conviene, y el 90 % de los encuestados es de Estados Unidos. Aun así, puedes ponerlo a prueba en tu próxima feria. Cuenta cuántas personas pasan por tu stand en diez minutos y cuántas tocan algo.",
          },
        ],
      },
      {
        h2: "Cuatro ideas para tu stand según lo que vendes",
        bloques: [
          {
            tipo: "tabla",
            titulo: "Qué experiencia conviene según tu producto",
            cabeza: ["Si vendes", "Prueba con", "Qué se lleva el visitante"],
            filas: [
              ["Un equipo que se puede encender", "Una demostración funcionando", "Lo ve trabajar y pregunta por su caso"],
              ["Algo que no se ve por fuera", "Un videojuego o un video que lo abre por dentro", "Entiende para qué sirve cada parte"],
              ["Muchos modelos o medidas", "Un configurador en pantalla para armar su pedido", "Sale con una opción elegida"],
              ["Un servicio", "Una trivia o un diagnóstico corto", "Descubre qué le falta resolver"],
            ],
            nota: "Recomendación de Resuelto a partir de su trabajo en ferias.",
          },
          {
            tipo: "p",
            texto: "Elige una sola. Debe durar uno o dos minutos, entenderse sin que nadie la explique y terminar en una conversación con tu vendedor.",
          },
        ],
      },
      {
        h2: "El videojuego sobre energía solar que jugaron unas 100 personas en ExpoSolar 2026",
        bloques: [
          {
            tipo: "p",
            texto: "Para el stand de Livoltek en ExpoSolar 2026 creamos Solar Island, un videojuego en pantalla táctil. El visitante instala los equipos de la marca hasta encender cuatro casas. Calculamos que lo jugaron unas 100 personas en dos días de feria.",
          },
          {
            tipo: "p",
            texto: "Para Z-Link, en Expo Agua 2026, pusimos en marcha una demostración con medidores de agua funcionando. Con el agua corriendo se puede ver lo que mide cada equipo.",
          },
          {
            tipo: "p",
            texto: "En los dos casos el mismo equipo hizo también la cobertura. Ese material sirve después para reuniones, presentaciones y redes.",
          },
        ],
      },
      {
        h2: "Cómo preparar un stand en ferias antes, durante y después del evento",
        bloques: [
          {
            tipo: "lista",
            orden: true,
            items: [
              { t: "Antes, elige una meta.", d: "Contactos de empresas, reuniones agendadas o cotizaciones. De ahí sale la experiencia." },
              {
                t: "Prueba el videojuego o la demostración.",
                d: "Con alguien que no conozca tu producto y sin ayudarlo. Si se traba, corrígelo antes del evento.",
              },
              {
                t: "Lleva a quien sabe responder.",
                d: "El 58 % puso hablar con un especialista del expositor entre las tres cosas que más le ayudarían a interactuar.",
              },
              { t: "Anota qué preguntó cada persona.", d: "Nombre, empresa y la duda que dejó. Con eso tu vendedor escribe un mensaje que no parece copiado." },
              { t: "Después, contacta primero a quien pidió precio.", d: "Y manda el video de lo que vio en tu stand." },
            ],
          },
        ],
      },
      {
        h2: "Qué medir para saber si la feria valió la inversión",
        bloques: [
          {
            tipo: "p",
            texto: "Cuenta cuántas personas participaron, cuántas dejaron sus datos, cuántas pidieron una reunión y cuántas compraron en los meses siguientes. Divide lo que gastaste entre las reuniones que conseguiste. Ese número te sirve para comparar una feria con otra.",
          },
          {
            tipo: "p",
            texto: "Define qué datos vas a pedir antes de construir la experiencia. En Resuelto eso queda escrito en la propuesta y el videojuego se prueba antes del evento.",
          },
        ],
      },
    ],
    faq: [
      {
        p: "¿Qué es un stand interactivo?",
        r: "Es un stand donde el visitante hace algo con tu producto, como probarlo, armarlo o jugar con él. Puede llevar una pantalla táctil, aunque una demostración con el equipo real también cuenta.",
      },
      {
        p: "¿Un videojuego sirve para vender un producto técnico?",
        r: "Ayuda a explicarlo, cuando el videojuego gira alrededor del producto. En Solar Island el visitante instala equipos de la marca. La venta la cierra tu equipo en la conversación que viene después.",
      },
      {
        p: "¿Se puede usar el mismo videojuego en otra feria?",
        r: "Sí, si se construye como versión reutilizable. Conviene pedirlo desde el inicio, para cambiar textos o productos sin empezar de cero.",
      },
      {
        p: "¿Cuánto cuesta una experiencia para mi stand?",
        r: "El videojuego y la demostración se cotizan según lo que tenga que hacer el visitante y los equipos que uses. Si lo que buscas es un video para la pantalla del stand, un spot con IA en Resuelto parte de USD 1,500 más IGV.",
      },
    ],
    fuentes: [
      {
        nombre: "Freeman, informe de tendencias comerciales 2025, 1,022 asistentes, en inglés",
        url: "https://www.freeman.com/wp-content/uploads/2025/04/Freeman-Commerce-Report-2025.pdf",
        fecha: "abril de 2025",
      },
      {
        nombre: "Resuelto, videojuego Solar Island, cálculo propio de participación",
        url: "https://www.resueltoagency.com/servicios/videojuegos-a-medida",
        fecha: "2026",
      },
    ],
    soloNoticias: true,
  },
];
