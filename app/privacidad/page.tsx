import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CookiesContenido, PrivacidadContenido, TerminosContenido } from "@/components/LegalNotice";
import { SITE } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Privacidad, cookies y términos | ${SITE.brandName}`,
  description:
    "Cómo RESUELTO SMART SOLUTIONS S.A.C. trata los datos personales recogidos en resueltoagency.com, conforme a la Ley N.º 29733.",
  alternates: { canonical: "https://www.resueltoagency.com/privacidad" },
};

export default function PrivacidadPage() {
  return (
    <main className="relative">
      <Navbar />
      <article
        className="mx-auto max-w-3xl px-6 pt-36 pb-24 font-body text-muted space-y-5
                   leading-relaxed [&_strong]:text-cream [&_strong]:font-semibold
                   [&_a]:underline [&_a]:decoration-white/30 hover:[&_a]:text-cream"
      >
        <h1 className="font-display font-black tracking-[-.04em] text-4xl md:text-5xl text-cream mb-2">
          Política de Privacidad
        </h1>
        <p className="text-sm text-muted/60">Última actualización: 18 de octubre de 2026</p>
        <PrivacidadContenido />
        <h2 id="cookies" className="font-display text-2xl md:text-3xl text-cream pt-10 scroll-mt-24">
          Política de Cookies
        </h2>
        <CookiesContenido />
        <h2 id="terminos" className="font-display text-2xl md:text-3xl text-cream pt-10 scroll-mt-24">
          Términos y Condiciones
        </h2>
        <TerminosContenido />
      </article>
      <Footer />
    </main>
  );
}
