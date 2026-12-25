import Link from "next/link";
import { CASOS_ESCRITOS } from "@/lib/nuevos/casos";

// Casos por escrito: enlaces reales a /casos/[slug]. El carrusel de arriba solo
// muestra videos, y sin esta lista ninguna página enlazaba a los siete casos.
export default function CasosEnlaces() {
  return (
    <div className="mt-12">
      <h3 className="font-display text-xl font-extrabold tracking-tight text-cream">Lee los casos</h3>
      <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {CASOS_ESCRITOS.map((c) => (
          <li key={c.slug} className="bg-[#0d0c08]">
            <Link href={`/casos/${c.slug}`} className="block h-full p-5 transition-colors hover:bg-white/[0.05]">
              <span className="block font-display font-bold text-cream">{c.cliente}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{c.que}</span>
              {c.anterior && <span className="mt-2 block text-xs text-muted">Trabajo del equipo antes de Resuelto</span>}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm text-muted">
        ¿Quieres un spot con IA para tu marca? Mira{" "}
        <Link href="/servicios/spot-publicitario-ia" className="text-cream underline decoration-[#1A80FF] underline-offset-4">qué incluye un spot con IA</Link>.
        {" "}¿Tu empresa es de energía solar? Tenemos una página con{" "}
        <Link href="/casos-de-exito-energia-solar" className="text-cream underline decoration-[#1A80FF] underline-offset-4">casos de éxito para tu rubro</Link>.
      </p>
    </div>
  );
}
