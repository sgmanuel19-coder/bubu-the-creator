"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/constants";

const WA = `${SITE.links.whatsapp}?text=${encodeURIComponent("Hola, vi su página web y quiero cotizar un proyecto.")}`;

// Barra de contacto en celular: aparece al pasar la portada y se esconde
// mientras el aviso de cookies ocupa ese lugar.
export default function BarraMovil({ cotizar = "/cotizar", wa = WA, servicio }: { cotizar?: string; wa?: string; servicio?: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const mirar = () =>
      setVer(window.scrollY > window.innerHeight && !document.querySelector(".cookie-barra"));
    mirar();
    window.addEventListener("scroll", mirar, { passive: true });
    return () => window.removeEventListener("scroll", mirar);
  }, []);
  return (
    <div className={`barra-movil${ver ? " on" : ""}`} inert={!ver}>
      <a href={wa} data-loc="barra" data-service={servicio} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <Link href={cotizar}>Cotizar</Link>
    </div>
  );
}
