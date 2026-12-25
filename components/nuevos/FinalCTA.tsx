"use client";

import { LIDERES } from "@/lib/nuevos/servicios-detalle";
import { motion } from "framer-motion";
import Image from "next/image";
import { SITE } from "@/lib/nuevos/constants";
import AnimatedSection from "@/components/AnimatedSection";


// Pregunta propia de cada caso; los demás usan la general.
const TITULO: Record<string, string[]> = {
  "hexing-group": ["Lleva tu tecnología", "a más clientes"],
  livoltek: ["¿Quieres llegar a clientes", "fuera de tu nicho?"],
  wellmax: ["Muestra tu catálogo", "con videos hechos con IA."],
  "andet-solar": ["Haz de tu web", "una herramienta de ventas."],
  "win-internet": ["Haz que tu marca", "se entienda y se recuerde."],
};

const TEXTO: Record<string, string> = {
  livoltek: "Convertimos un producto técnico en videos, videojuegos y campañas que también entiende quien no es de tu rubro. Así puedes llegar a más personas y a nuevos mercados.",
};

export default function FinalCTA({ slug }: { slug?: string }) {
  const titulo = (slug && TITULO[slug]) || SITE.cta.title;
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Dual glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[350px] rounded-full
                        bg-neon-green/10 blur-[90px]" />
        <div className="absolute top-1/2 right-1/3 translate-x-1/2 -translate-y-1/2
                        w-[500px] h-[300px] rounded-full
                        bg-neon-purple/10 blur-[90px]" />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-pattern opacity-35" />

      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/35 to-neon-purple/35" />

      <div className="container-base relative z-10 max-w-4xl mx-auto">

        {/* ── Circular photo + text layout ── */}
        <div className="flex flex-col items-center text-center">

          {/* El equipo, sin poner a una sola persona por delante */}
          <AnimatedSection className="mb-10">
            <div className="flex justify-center">
              {Object.values(LIDERES).map((l, i) => (
                <Image key={l.nombre} src={l.foto} alt="" width={84} height={84}
                  className={`h-[84px] w-[84px] rounded-full border-[3px] border-[#0D0C08] object-cover ${i ? "-ml-5" : ""}`} />
              ))}
            </div>
            <p className="mt-4 font-display font-bold text-cream text-lg">El equipo de Resuelto</p>
          </AnimatedSection>

          {/* ── Headline ── */}
          <AnimatedSection className="mb-6">
            <h2
              className="font-display font-bold tracking-tighter leading-[1.05]"
              style={{ fontSize: "clamp(2.2rem, 5.5vw, 5rem)" }}
            >
              {titulo.map((line, i) => (
                <span key={i} className="block">
                  {i > 0 && " "}
                  {i === 1 ? (
                    <span className="text-holo">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h2>
          </AnimatedSection>

          {/* Body */}
          <AnimatedSection delay={0.15} className="mb-10">
            <p className="font-body text-muted text-lg lg:text-xl leading-relaxed max-w-2xl mx-auto">
              {(slug && TEXTO[slug]) || SITE.cta.body}
            </p>
          </AnimatedSection>

          {/* ── CTAs ── */}
          <AnimatedSection delay={0.25} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a href="/cotizar"
              className="btn-glow w-full sm:w-auto justify-center text-base lg:text-lg px-10 py-5">
              Cotizar →
            </a>
            <a href={SITE.links.whatsapp}
              className="btn-outline w-full sm:w-auto justify-center text-base lg:text-lg px-10 py-5">
              {SITE.cta.ctaSecondary}
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.35} className="space-y-2">
            <p className="text-xs font-body text-muted/80 tracking-wide">
              {SITE.cta.disclaimer}
            </p>
            <p className="text-xs font-body text-neon-green/85 tracking-wide">
              Apruebas cada etapa antes de que sigamos con la siguiente.
            </p>
          </AnimatedSection>
        </div>

      </div>
    </section>
  );
}
