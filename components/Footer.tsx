import { SITE } from "@/lib/constants";
import { SERVICIOS } from "@/lib/servicios";

// Mapa corto del sitio: desde cualquier página se llega a todas las demás.
const COLUMNAS = [
  { titulo: "Servicios", enlaces: SERVICIOS.map((s) => ({ t: s.title, h: `/servicios/${s.id}` })) },
  {
    titulo: "Trabajos",
    enlaces: [
      { t: "Portafolio", h: "/casos" },
      { t: "WIN Internet", h: "/casos/win-internet" },
      { t: "Hexing Group", h: "/casos/hexing-group" },
      { t: "Wellmax", h: "/casos/wellmax" },
      { t: "Livoltek", h: "/casos/livoltek" },
      { t: "ANDET Solar", h: "/casos/andet-solar" },
      { t: "Páginas web", h: "/casos?portafolio=web" },
      { t: "Casos de éxito en energía solar", h: "/casos-de-exito-energia-solar" },
    ],
  },
  {
    titulo: "Noticias",
    enlaces: [
      { t: "Cuánto cuesta un spot con IA", h: "/noticias/cuanto-cuesta-un-spot-publicitario" },
      { t: "Cuánto cuesta una página web", h: "/noticias/cuanto-cuesta-una-pagina-web-en-peru" },
      { t: "Cómo se hace un spot con IA", h: "/noticias/como-se-hace-un-spot-publicitario-con-ia" },
      { t: "Ver todas las noticias", h: "/noticias" },
    ],
  },
  {
    titulo: "Resuelto",
    enlaces: [
      { t: "Sobre nosotros", h: "/sobre-mi" },
      { t: "Academy", h: "https://www.skool.com/the-ai-creative-process-3410/about" },
      { t: "Cotizar", h: "/cotizar" },
    ],
  },
];

const socialLinks = [
  { label: "LinkedIn", href: SITE.links.linkedin, icon: "in" },
  { label: "Instagram", href: SITE.links.instagram, icon: "ig" },
  { label: "TikTok", href: SITE.links.tiktok, icon: "tt" },
];

export default function Footer() {
  return (
    <footer className="relative bg-surface border-t border-white/5 py-12">
      <div className="container-base">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-3xl font-body text-sm leading-relaxed text-muted">
            Resuelto es una agencia de marketing y publicidad con IA en Lima, Perú. Hacemos spots publicitarios con
            inteligencia artificial, diseño de páginas web y tiendas virtuales, posicionamiento SEO, campañas en Google, Meta y TikTok Ads, cobertura de eventos corporativos, videojuegos a medida y capacitación en IA para empresas. Definimos
            la estrategia, producimos cada pieza y te explicamos los resultados en reportes que entiendes.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="/cotizar" className="btn-glow justify-center text-sm py-3 px-6">Cotizar →</a>
            <a href={SITE.links.whatsapp} data-loc="footer" target="_blank" rel="noopener noreferrer" className="btn-outline justify-center text-sm py-3 px-6">
              Hablar por WhatsApp
            </a>
          </div>
        </div>
        <nav aria-label="Mapa del sitio" className="mb-12 grid grid-cols-2 gap-x-6 gap-y-9 border-b border-white/5 pb-12 lg:grid-cols-4">
          {COLUMNAS.map((c) => (
            <div key={c.titulo}>
              <p className="mb-3 font-display text-sm font-bold text-cream">{c.titulo}</p>
              <ul className="space-y-2">
                {c.enlaces.map((e) => (
                  <li key={e.h}>
                    <a href={e.h} className="font-body text-sm text-muted hover:text-cream transition-colors">{e.t}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-lg tracking-widest text-gradient-brand mb-1">
              {SITE.brandName}
            </p>
            <p className="text-xs font-body text-muted/90">
              {SITE.city} ·{" "}
              <a href="mailto:roberth@resueltoagency.com" className="hover:text-cream/90 transition-colors">
                roberth@resueltoagency.com
              </a>
            </p>
            <p className="mt-1 text-xs font-body text-muted/75">
              RESUELTO SMART SOLUTIONS S.A.C. · RUC 20614688921
            </p>
            {/* Obligatorio y visible en la portada (D.S. 011-2011-PCM) */}
            <a
              href="/libro-de-reclamaciones"
              className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2
                         text-xs font-body text-cream/90 hover:border-white/40 transition-colors"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5z" />
                <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z" />
                <path d="M6.5 8h2.5M6.5 11h2.5M15 8h2.5M15 11h2.5" />
              </svg>
              Libro de Reclamaciones
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.02]
                           hover:border-violet-500/30 hover:bg-violet/10
                           flex items-center justify-center
                           transition-all duration-300 group"
              >
                <span className="text-xs font-display font-bold text-muted group-hover:text-violet-light transition-colors">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs font-body text-muted/75 text-center md:text-right">
            © {SITE.year} {SITE.brandName}. Todos los derechos reservados.
          </p>
        </div>

        {/* Legal: el texto completo vive en /privacidad. Antes iba entero en
            cada página y pesaba más que el contenido propio de los casos. */}
        <nav
          aria-label="Información legal"
          className="mt-10 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-3 border-t border-white/5 pt-6
                     text-xs font-body text-muted/90 [&_a:hover]:text-cream"
        >
          <a href="/privacidad">Política de Privacidad</a>
          <a href="/privacidad#cookies">Política de Cookies</a>
          <a href="/privacidad#terminos">Términos y Condiciones</a>
        </nav>
      </div>
    </footer>
  );
}
