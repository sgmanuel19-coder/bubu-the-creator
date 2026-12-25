"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { cotizarHref } from "@/lib/cotizacion";

const navLinks = [
  // En el orden en que decide un cliente: qué hacen, qué han hecho, quiénes
  // son y qué publican. Al inicio se vuelve por el logo.
  { label: "Servicios", href: "/servicios" },
  { label: "Portafolio", href: "/casos" },
  { label: "Sobre nosotros", href: "/sobre-mi" },
  { label: "Noticias", href: "/noticias" },
  // Academy: vive en Skool desde 2026-10 (el portal /taller se eliminó).
  // Noticias reemplaza a Blog (/guias) desde el 2026-12-25, pedido de Roberth.
];

export default function Navbar({ minimal = false }: { minimal?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Hide on scroll-down, show on scroll-up or near top
      if (y < 80) {
        setNavVisible(true);
      } else {
        setNavVisible(y < lastY.current);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desde la página de un servicio, el formulario abre con ese servicio elegido.
  const cotizar = cotizarHref(pathname.match(/^\/(?:servicios|lp)\/([^/]+)/)?.[1] ?? "");

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        menuOpen
          ? "bg-bg border-b border-neon-green/10"
          : scrolled
          ? "bg-bg/88 backdrop-blur-xl border-b border-neon-green/10"
          : // Arriba de todo el menú va sobre la foto del hero. Un degradado
            // oscuro corto lo hace legible sobre fotos claras (cielo de /casos)
            // sin tapar la imagen. Al hacer scroll manda el fondo sólido de abajo.
            "bg-gradient-to-b from-bg/90 via-bg/60 to-transparent"
      }`}
      style={{
        transform: navVisible || menuOpen ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 0.35s cubic-bezier(0.21,0.47,0.32,0.98), background-color 0.5s, border-color 0.5s, backdrop-filter 0.5s",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative transition-all duration-300 group-hover:opacity-80">
              <div
                className="absolute inset-0 blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-300"
                style={{ background: "rgba(26,128,255,0.5)", borderRadius: 4 }}
              />
              <Image
                src="/images/logo-mark.png"
                alt="RESUELTO logo"
                width={44}
                height={44}
                className="relative object-contain"
              />
            </div>
            <span
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                fontWeight: 600,
                letterSpacing: "0.45em",
                fontSize: "0.85rem",
                color: "#EEEBD4",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              {SITE.brandName}
            </span>
          </Link>

          {/* Desktop nav — oculto en modo minimal */}
          {!minimal && (
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap text-sm font-display font-medium tracking-wider uppercase transition-colors hover-underline ${
                    isActive(link.href)
                      ? "text-neon-green"
                      : "text-muted hover:text-cream"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          )}

          {/* CTA — oculto en modo minimal */}
          {!minimal && (
            <div className="hidden lg:flex items-center gap-5">
              <a href={SITE.links.whatsapp} data-loc="header" className="text-sm font-display font-medium text-muted hover:text-cream transition-colors" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <Link href={cotizar} className="btn-glow text-sm py-2.5 px-6">
                Cotizar <span className="ml-1">→</span>
              </Link>
            </div>
          )}

          {/* Mobile hamburger — oculto en modo minimal */}
          {!minimal && (
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green/50 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
            >
              <span className={`block w-6 h-0.5 bg-neon-green transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-6 h-0.5 bg-cream transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-6 h-0.5 bg-neon-purple transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          )}
        </div>

        {!minimal && menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="lg:hidden border-t border-neon-green/10 py-6 flex flex-col gap-4 overflow-y-auto max-h-[calc(100dvh-4rem)]"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-display uppercase tracking-wider transition-colors ${
                  isActive(link.href)
                    ? "text-neon-green"
                    : "text-muted hover:text-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href={cotizar} onClick={() => setMenuOpen(false)} className="btn-glow mt-2 justify-center text-sm py-3 px-6">
              Cotizar →
            </Link>
            <a
              href={SITE.links.whatsapp}
              data-loc="header_mobile"
              onClick={() => setMenuOpen(false)}
              className="btn-outline justify-center text-sm py-3 px-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </motion.div>
        )}
      </div>
    </header>
  );
}
