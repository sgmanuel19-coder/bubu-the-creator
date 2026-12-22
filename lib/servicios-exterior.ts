// Páginas de servicio para la pauta fuera del Perú (/lp/[slug]).
//
// Misma oferta que /servicios/[slug], sin «Lima» ni «Perú» en títulos y sin
// botón para llamar al número de Lima. Precios en USD (ya lo están). Se usan
// como destino de los anuncios de Santiago, Buenos Aires, Ciudad de México y
// Bogotá (doc 67, ítems 6 y 8). Van con noindex, como /masterclass y /empezar:
// el contenido repite el de /servicios y no deben competir con él en Google.
import { DETALLE, type DetalleServicio } from "@/lib/servicios-detalle";

type Cambios = Partial<Pick<DetalleServicio, "h1" | "h1Acento" | "tituloSeo" | "descripcionSeo" | "bajada" | "mockup">>;

const CAMBIOS: Record<string, Cambios> = {
  "spot-publicitario-ia": {
    h1: "Spot publicitario con inteligencia artificial:",
    h1Acento: "productora audiovisual para empresas",
    tituloSeo: "Spot publicitario con inteligencia artificial para empresas",
    descripcionSeo:
      "Spots con inteligencia artificial y acabado de cine, más el contenido del mes, sin set ni rodaje. Dirigidos plano por plano y entregados en semanas. Desde USD 1,500.",
    // Sin piezas con logos de marcas que no son clientes.
    mockup: {
      tipo: "reel",
      piezas: [
        { src: "/videos/comercial-12.mp4", poster: "/images/portfolio/posters/comercial-12.jpg", etiqueta: "WIN Internet" },
        { src: "/videos/comercial-13.mp4", poster: "/images/portfolio/posters/comercial-13.jpg", etiqueta: "Pieza de autor" },
        { src: "/videos/comercial-11.mp4", poster: "/images/portfolio/posters/comercial-11.jpg", etiqueta: "Pieza de autor" },
        { src: "/videos/comercial-01.mp4", poster: "/images/portfolio/posters/comercial-01.jpg", etiqueta: "Smart System Perú" },
      ],
    },
  },
  "diseno-paginas-web": {
    h1: "Diseño de páginas web",
    h1Acento: "para empresas",
    tituloSeo: "Diseño de páginas web para empresas: landing y web corporativa",
    descripcionSeo:
      "Landings desde USD 350 y webs corporativas desde USD 1,200, con estándar de agencia, listas para posicionar desde el código y medidas hasta el contacto.",
  },
};

export const SLUGS_EXTERIOR = Object.keys(CAMBIOS);

export function detalleExterior(slug: string): DetalleServicio | undefined {
  const base = DETALLE[slug];
  const cambios = CAMBIOS[slug];
  if (!base || !cambios) return undefined;
  return { ...base, ...cambios };
}

/** Países de la pauta exterior (más el Perú, de donde sale el servicio). */
export const PAISES_EXTERIOR = ["Perú", "Chile", "Argentina", "México", "Colombia"];
