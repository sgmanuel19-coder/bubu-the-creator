// Textos aprobados por Roberth el 24-dic-2026 para seis páginas. El resto del
// sitio sigue con los archivos de siempre hasta que se apruebe su cambio.
// ============================================================
// PORTAFOLIO — DATA EDITABLE
// Para agregar un video a una sección, pega su link en `url`.
//
//   ★ RECOMENDADO — Google Drive (miniatura automática + video limpio):
//     sube el video a Drive, compártelo como "Cualquiera con el enlace",
//     y pega el link:  https://drive.google.com/file/d/FILE_ID/view
//
//   También soportado:
//   Archivo propio: coloca el mp4 en /public/videos/ → url: "/videos/pieza.mp4"
//   Instagram: https://www.instagram.com/reel/XXXX/  ó  /p/XXXX/   (muestra la UI de Instagram)
//   TikTok:    https://www.tiktok.com/@user/video/1234567890
//   YouTube:   https://www.youtube.com/watch?v=XXXX  (usa wide:true para 16:9)
//
// Un slot con url:null se muestra como "Tu pieza reciente + agregar".
// Todo lo de estos capítulos es TRABAJO RECIENTE HECHO CON IA.
// ============================================================

export type Piece = {
  url: string | null;
  label: string;
  client: string;
  wide?: boolean;
  // Miniatura opcional (ruta en /public, ej. "/images/portfolio/thumbs/comercial-1.jpg").
  // Si no se define: mp4 usa su primer frame, YouTube usa su thumbnail automático.
  thumb?: string;
};

export type Chapter = {
  n: string;
  id: string;
  title: string;
  desc: string;
  pieces: Piece[];
};

export const CHAPTERS: Chapter[] = [
  {
    // El capítulo se agrupa por `client`: cada marca distinta arma su propia
    // fila con su encabezado, en el orden en que aparecen acá.
    n: "01",
    id: "comerciales-ia",
    title: "Comerciales IA",
    desc: "Spots y campañas hechos con IA, sin set ni rodaje.",
    pieces: [
      // 2026-12-21: se quitaron 04 (Fibrín de la tribuna a la cancha), 07
      // (columpiándose entre edificios), 09 (el ogro) y dos de fútbol
      // (05 y 06, Copa Mundial) para no saturar de Fibrín.
      { url: "/videos/win-fibrin-l1max.mp4", label: "Fibrín · Torneo Clausura L1MAX", client: "WIN Internet" },
      { url: "/videos/win-fibrin-0915.mp4", label: "Fibrín, el personaje de la marca", client: "WIN Internet" },
      { url: "/videos/win-fibrin-halloween.mp4", label: "Fibrín · Halloween", client: "WIN Internet" },
      { url: "/videos/win-huawei-naufrago.mp4", label: "Huawei × WIN · El náufrago", client: "WIN Internet", wide: true },
      { url: "/videos/win-huawei-branding.mp4", label: "Huawei × WIN · Marca compartida", client: "WIN Internet", wide: true },
      { url: "/videos/resuelto-set-que-no-existe.mp4", label: "Comercial IA · El set que no existe", client: "Resuelto" },
      { url: "/videos/resuelto-podria-ser-un-comercial.mp4", label: "Comercial IA · Esto podría ser un comercial", client: "Resuelto", wide: true },
      { url: "/videos/payphone-no-te-congeles.mp4", label: "No te congeles", client: "Piezas de autor", wide: true },
      // 4:3 de origen (752×560), compuesto a 16:9 con relleno desenfocado.
      { url: "/videos/corona-tsunami.mp4", label: "El tsunami", client: "Piezas de autor", wide: true },
      { url: "/videos/comercial-01.mp4", label: "¡Ábreme!", client: "Acceso Smart Perú", wide: true },
      // 4:3 de origen, póster y clip compuestos a 16:9 con relleno desenfocado.
      { url: "/videos/comercial-11.mp4", label: "Comercial de botas", client: "Piezas de autor", wide: true },
      // 08 también es 4:3 de origen, mismo tratamiento.
      { url: "/videos/comercial-08.mp4", label: "Comercial de calzado", client: "Piezas de autor", wide: true },
      { url: "/videos/comercial-10.mp4", label: "Comercial de tecnología", client: "Piezas de autor", wide: true },
      { url: "/videos/rolex-comercial.mp4", label: "Comercial de relojería", client: "Piezas de autor" },
      { url: "/videos/lacoste-comercial.mp4", label: "Comercial de moda", client: "Piezas de autor", wide: true },
    ],
  },
  {
    n: "02",
    id: "video-producto-ia",
    title: "Video de Producto IA",
    desc: "Tu producto en primer plano, sin estudio ni sesión de fotos.",
    pieces: [
      { url: "/videos/hexing-cusco-medidores.mp4", label: "Video producto IA · Medidores", client: "Hexing · XII CEDELEF Cusco", wide: true },
      { url: "/videos/producto-01.mp4", label: "Video producto IA", client: "Resuelto Agency", wide: true },
      { url: "/videos/producto-02.mp4", label: "Video producto IA", client: "Resuelto Agency" },
      { url: "/videos/producto-03.mp4", label: "Video producto IA", client: "Resuelto Agency" },
      { url: "/videos/producto-04.mp4", label: "Video producto IA", client: "Resuelto Agency" },
      { url: "/videos/producto-05.mp4", label: "Video producto IA", client: "Resuelto Agency" },
      { url: "/videos/producto-06.mp4", label: "Video producto IA", client: "Resuelto Agency" },
      { url: "/videos/producto-07.mp4", label: "Video producto IA", client: "Resuelto Agency" },
    ],
  },
  {
    n: "03",
    id: "ugc-ia",
    title: "Videos estilo usuario (UGC) IA",
    desc: "Videos con el estilo de un usuario, con presentadores generados con IA que muestran el producto.",
    pieces: [
      { url: "/videos/ugc-01.mp4", label: "UGC IA", client: "Resuelto Agency" },
      { url: "/videos/ugc-02.mp4", label: "UGC IA", client: "Resuelto Agency" },
      { url: "/videos/ugc-03.mp4", label: "UGC IA", client: "Resuelto Agency" },
      { url: "/videos/ugc-04.mp4", label: "UGC IA", client: "Resuelto Agency" },
      { url: "/videos/ugc-05.mp4", label: "UGC IA", client: "Resuelto Agency" },
      { url: "/videos/ugc-06.mp4", label: "UGC IA", client: "Resuelto Agency" },
    ],
  },
  {
    n: "04",
    id: "storytelling-ia",
    title: "Historias de marca IA",
    desc: "Historias cortas de marca y tomas de apoyo hechas con IA.",
    pieces: [
      { url: "/videos/win-tesla-storytelling.mp4", label: "Storytelling IA · Tesla trend", client: "WIN Internet" },
      { url: "/videos/story-01.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-02.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-03.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-04.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-05.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-06.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-07.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-08.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-09.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-10.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-11.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-12.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-13.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
      { url: "/videos/story-14.mp4", label: "Storytelling IA", client: "Resuelto Agency" },
    ],
  },
  {
    n: "05",
    id: "content-ia",
    title: "Avatar IA",
    desc: "Presentadores creados con IA que explican tu producto. Tu marca usa siempre la misma cara, sin cámara ni actor.",
    pieces: [
      { url: "/videos/avatar-1014.mp4", label: "Avatar IA", client: "Resuelto Agency", wide: true },
      { url: "/videos/avatar-01.mp4", label: "Avatar IA", client: "Resuelto Agency" },
      { url: "/videos/avatar-02.mp4", label: "Avatar IA", client: "Resuelto Agency", wide: true },
      { url: "/videos/avatar-03.mp4", label: "Avatar IA", client: "Resuelto Agency", wide: true },
      { url: "/videos/avatar-04.mp4", label: "Avatar IA", client: "Resuelto Agency" },
      { url: "/videos/avatar-05.mp4", label: "Avatar IA", client: "Resuelto Agency" },
      { url: "/videos/avatar-06.mp4", label: "Avatar IA", client: "Resuelto Agency", wide: true },
      // 4:3 de origen. Va en slot 16/9 como el resto del capítulo, y tanto su
      // póster como su clip ya vienen compuestos a 16:9 con relleno
      // desenfocado — así la grilla no le recorta la cara.
      { url: "/videos/avatar-07.mp4", label: "Avatar IA", client: "Resuelto Agency", wide: true },
    ],
  },
];

// ============================================================
// IMÁGENES — diseño IA, casos de éxito y sitios web
// ============================================================

export type ImagePiece = {
  src: string | null;
  label: string;
  client?: string;
};

// Imágenes de casos de éxito — cada imagen ya trae el texto del caso incrustado.
// Carrusel animado, clic para agrandar.
export const CASE_IMAGES: ImagePiece[] = [
  { src: "/images/portfolio/slide-01.png", label: "WIN Internet" },
  { src: "/images/portfolio/slide-02.png", label: "Mañana Me Caso" },
  { src: "/images/portfolio/slide-03.png", label: "Livoltek" },
  { src: "/images/portfolio/slide-04.png", label: "Redondos" },
  { src: "/images/portfolio/slide-05.png", label: "Wong Cencosud" },
  { src: "/images/portfolio/slide-06.png", label: "Marcas" },
];

// Piezas de diseño gráfico generadas con IA — pega la ruta de imagen en /public/images/...
export const DESIGN_IMAGES: ImagePiece[] = [
  { src: "/images/portfolio/design/design-01.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-02.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-03.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-04.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-05.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-06.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-07.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-08.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-09.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-10.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-11.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-12.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-13.jpg", label: "Diseño IA" },
  { src: "/images/portfolio/design/design-14.jpg", label: "Diseño IA" },
];

// ============================================================
// ANTES DE LA IA — producción tradicional (grabación real, sin IA)
// Mismo mecanismo de pestañas que las categorías IA.
// ============================================================

export const TRADITIONAL_CHAPTERS: Chapter[] = [
  {
    n: "01",
    id: "trad-comerciales",
    title: "Comerciales",
    desc: "Producción comercial tradicional, con grabación real con cámara, sin IA.",
    pieces: [
      { url: "/videos/trad-comerciales-01.mp4", label: "Comercial", client: "Resuelto Agency", wide: true },
      { url: "/videos/trad-comerciales-02.mp4", label: "Comercial", client: "Resuelto Agency", wide: true },
      { url: "/videos/trad-comerciales-03.mp4", label: "Comercial", client: "Resuelto Agency", wide: true },
      { url: "/videos/trad-comerciales-04.mp4", label: "Comercial", client: "Resuelto Agency", wide: true },
    ],
  },
  {
    n: "02",
    id: "trad-coberturas",
    title: "Coberturas",
    desc: "Cobertura de eventos y rodajes con cámara, de antes y de ahora, como ExpoSolar 2026 con Livoltek.",
    pieces: [
      { url: "/videos/livoltek-exposolar-autosolar.mp4", label: "Cobertura · Entrevista AutoSolar", client: "Livoltek · ExpoSolar 2026" },
      { url: "/videos/cobertura-1002.mp4", label: "Cobertura de evento", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-01.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-02.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-03.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-04.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-05.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-06.mp4", label: "Cobertura", client: "Resuelto Agency" },
      { url: "/videos/trad-coberturas-07.mp4", label: "Cobertura", client: "Resuelto Agency" },
    ],
  },
  {
    n: "03",
    id: "trad-io-bcp",
    title: "iO del BCP",
    desc: "Producción tradicional para iO del BCP.",
    pieces: [
      { url: "/videos/trad-io-bcp-01.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-io-bcp-02.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-io-bcp-03.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-io-bcp-04.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-io-bcp-05.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-io-bcp-06.mp4", label: "iO del BCP", client: "Trabajo anterior del equipo" },
    ],
  },
  {
    n: "04",
    id: "trad-wong",
    title: "Wong",
    desc: "Producción tradicional para Wong · Cencosud.",
    pieces: [
      { url: "/videos/trad-wong-01.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-wong-02.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-wong-03.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-wong-04.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-wong-05.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-wong-06.mp4", label: "Wong", client: "Trabajo anterior del equipo" },
    ],
  },
  {
    n: "05",
    id: "trad-redondos",
    title: "Redondos",
    desc: "Producción tradicional para Redondos.",
    pieces: [
      { url: "/videos/trad-redondos-01.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-redondos-02.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-redondos-03.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-redondos-04.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-redondos-05.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
      { url: "/videos/trad-redondos-06.mp4", label: "Redondos", client: "Trabajo anterior del equipo" },
    ],
  },
];

// True si la url es un archivo de video propio (se muestra SOLO el video).
export function isVideoFile(url: string | null): boolean {
  if (!url) return false;
  return /\.(mp4|webm|mov|m4v)$/i.test(url) || url.startsWith("/videos/");
}

// Extrae el ID de un link de Google Drive.
//   https://drive.google.com/file/d/FILE_ID/view?usp=sharing
//   https://drive.google.com/open?id=FILE_ID
export function driveId(url: string | null): string | null {
  if (!url || !url.includes("drive.google.com")) return null;
  const m = url.match(/\/file\/d\/([^/?#]+)/) || url.match(/[?&]id=([^&#]+)/);
  return m ? m[1] : null;
}

// Extrae el ID de un link de YouTube.
export function youtubeId(url: string | null): string | null {
  if (!url) return null;
  if (url.includes("youtu.be")) return url.split("youtu.be/")[1]?.split(/[?&/]/)[0] || null;
  if (url.includes("youtube.com")) return new URLSearchParams(url.split("?")[1] || "").get("v");
  return null;
}

// Miniatura automática para la tarjeta de la galería.
export function autoThumb(piece: Piece): string | null {
  if (piece.thumb) return piece.thumb;
  const dv = driveId(piece.url);
  if (dv) return `https://drive.google.com/thumbnail?id=${dv}&sz=w800`;
  const yt = youtubeId(piece.url);
  if (yt) return `https://img.youtube.com/vi/${yt}/hqdefault.jpg`;
  // mp4 propio: usamos un póster generado (mismo nombre, .jpg). Antes la
  // miniatura era un <video preload="metadata">, y con ~30 tarjetas en pantalla
  // eso disparaba 30 descargas parciales de video solo para pintar un frame.
  if (piece.url && piece.url.startsWith("/videos/")) {
    return `/images/portfolio/posters/${piece.url.split("/").pop()!.replace(/\.mp4$/i, ".jpg")}`;
  }
  return null;
}

// Convierte un link de la pieza al src del iframe embebido.
export function embedSrc(url: string | null): string | null {
  if (!url) return null;
  if (isVideoFile(url)) return url;
  const dv = driveId(url);
  if (dv) return `https://drive.google.com/file/d/${dv}/preview`;
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    const id = url.includes("youtu.be")
      ? url.split("youtu.be/")[1]?.split(/[?&/]/)[0]
      : new URLSearchParams(url.split("?")[1] || "").get("v");
    return id ? `https://www.youtube.com/embed/${id}` : null;
  }
  if (url.includes("tiktok.com")) {
    const id = url.split("/video/")[1]?.split(/[?&/]/)[0];
    return id ? `https://www.tiktok.com/embed/v2/${id}` : null;
  }
  if (url.includes("instagram.com")) {
    return url.replace(/\/?$/, "/") + "embed/";
  }
  return null;
}

// Clip liviano en bucle para la tarjeta de la galería (el "gif" que se ve en la grilla).
// Se generan con ffmpeg a 480px de lado largo, 8s, sin audio → ~135 KB promedio,
// contra los ~7 MB del master. Sin esto, autoreproducir la grilla entera
// significaría descargar decenas de megas por capítulo.
export function previewSrc(piece: Piece): string | null {
  if (!piece.url || !piece.url.startsWith("/videos/")) return null;
  return `/videos/preview/${piece.url.split("/").pop()}`;
}
