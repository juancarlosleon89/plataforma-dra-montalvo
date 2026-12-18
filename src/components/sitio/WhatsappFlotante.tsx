"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { IconoWhatsapp } from "@/components/ui";

/**
 * Botón flotante de WhatsApp. Se oculta mientras se ven la portada, la sección de contacto
 * o el pie de página: esas zonas ya tienen su propio botón de WhatsApp y así el botón
 * flotante no tapa textos ni enlaces.
 */
export function WhatsappFlotante({ href }: { href: string }) {
  const [oculto, setOculto] = useState(true);
  const ruta = usePathname();

  useEffect(() => {
    const zonas = document.querySelectorAll(".hero, #contacto, .footer");
    if (zonas.length === 0) {
      const id = requestAnimationFrame(() => setOculto(false));
      return () => cancelAnimationFrame(id);
    }
    const enPantalla = new Set<Element>();
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? enPantalla.add(e.target) : enPantalla.delete(e.target)));
      setOculto(enPantalla.size > 0);
    }, { rootMargin: "0px 0px -80px 0px" });
    zonas.forEach((z) => io.observe(z));
    return () => io.disconnect();
  }, [ruta]);

  return (
    <a className={`wa-float ${oculto ? "is-hidden" : ""}`} href={href} target="_blank" rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp" aria-hidden={oculto || undefined} tabIndex={oculto ? -1 : undefined}>
      <IconoWhatsapp />
    </a>
  );
}
