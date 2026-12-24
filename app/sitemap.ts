import { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { SERVICIOS } from '@/lib/servicios';
import { GUIAS } from '@/lib/guias';

const BASE = 'https://www.resueltoagency.com';

// Fecha real del último cambio de contenido de cada grupo. Google deja de
// creer en un lastmod que no se mueve o que se mueve sin cambios: actualizar
// solo cuando cambie el texto de esas páginas.
// Servicios con texto nuevo el 24-dic-2026.
const SERVICIOS_24_DIC = ['posicionamiento-seo', 'diseno-paginas-web', 'spot-publicitario-ia', 'eventos-corporativos'];

const EDITADO = {
  inicio: '2026-12-23',
  servicios: '2026-12-23',
  casos: '2026-12-23',
  nosotros: '2026-12-21',
  legal: '2026-12-23',
};

/**
 * Sitemap servido en /sitemap.xml (lo declara app/robots.ts).
 *
 * Solo entra aquí lo que queremos que Google indexe. Quedan FUERA a propósito:
 *  - /energia            landing de cold email: se llega por link directo, no por búsqueda
 *  - /sistemas-ia        redirect 308 a /servicios
 *  - /ia-content-system  portal privado tras login
 *  - /noticias           eliminada el 2026-12-21 (redirige a /)
 *  - /trap-bot           honeypot
 *  - /masterclass        noindex a propósito (landing de pauta)
 *  - /empezar            noindex a propósito (embudo de pauta)
 *  - /lp/[slug]          noindex a propósito (destino de la pauta fuera del Perú)
 *  - /appstudio          app (RESUELTO IA Studio), no contenido
 *
 * La Academy vive en Skool desde 2026-10: el portal /taller se eliminó.
 *
 * Pedir la indexación de una URL con noindex es una señal contradictoria:
 * Google la reporta como error y le baja la confianza a todo el sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // ── Portafolio: una URL por caso, con texto y resultado propios ──────────
  const casos: MetadataRoute.Sitemap = SITE.proof.cases.map((c) => ({
    url: `${BASE}/casos/${c.slug}`,
    lastModified: new Date(EDITADO.casos),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // ── Una página por servicio: oferta, portafolio y paquetes ──────────────
  const servicios: MetadataRoute.Sitemap = SERVICIOS.map((sv) => ({
    url: `${BASE}/servicios/${sv.id}`,
    lastModified: new Date(SERVICIOS_24_DIC.includes(sv.id) ? '2026-12-24' : EDITADO.servicios),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // ── Guías: una por pregunta de búsqueda ──────────────────────────────────
  const guias: MetadataRoute.Sitemap = [
    {
      url: `${BASE}/guias`,
      lastModified: new Date(GUIAS.map((g) => g.actualizado).sort().at(-1)!),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    ...GUIAS.map((g) => ({
      url: `${BASE}/guias/${g.slug}`,
      lastModified: new Date(g.actualizado),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return [
    // ── Núcleo comercial ──────────────────────────────────────────────────
    {
      url: BASE,
      lastModified: new Date(EDITADO.inicio),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE}/servicios`,
      lastModified: new Date(EDITADO.servicios),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE}/casos`,
      lastModified: new Date('2026-12-24'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/casos/andet-solar`,
      lastModified: new Date('2026-12-24'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    ...casos,
    ...servicios,
    ...guias,
    {
      url: `${BASE}/sobre-mi`,
      lastModified: new Date(EDITADO.nosotros),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${BASE}/privacidad`,
      lastModified: new Date(EDITADO.legal),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE}/libro-de-reclamaciones`,
      lastModified: new Date('2026-10-20'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
