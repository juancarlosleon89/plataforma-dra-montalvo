"use client";
import { useEffect, useRef, useState } from "react";

type Video = { tipo: string; codigo: string };

/**
 * Carrusel de videos de Instagram. Usa el reproductor oficial (iframe /embed/) recortado:
 * la cabecera (perfil y «Ver perfil», 54 px) queda por encima del marco y el pie
 * («Ver más en Instagram», me gusta, comentarios) por debajo, así solo se ve el video (4:5).
 *
 * Rendimiento: cada reproductor de Instagram descarga ~1,5 MB y decenas de archivos. Por eso
 * un video solo se carga cuando la sección está cerca de la pantalla Y su tarjeta está visible
 * dentro del carrusel (o la persona la toca). Así se cargan 1–4 videos en vez de todos.
 */
export function CarruselInstagram({ videos }: { videos: Video[] }) {
  const pista = useRef<HTMLDivElement>(null);
  const [extremos, setExtremos] = useState({ inicio: true, fin: false });
  const [cargados, setCargados] = useState<Set<number>>(() => new Set());
  const cerca = useRef(false);          // ¿la sección ya está cerca de la pantalla?
  const visibles = useRef(new Set<number>()); // tarjetas que se ven dentro del carrusel
  const cargarVisibles = () => {
    if (!cerca.current || visibles.current.size === 0) return;
    // Una vez cargado, un video se queda cargado (no se reinicia al desplazarse).
    setCargados((prev) => ([...visibles.current].every((i) => prev.has(i)) ? prev : new Set([...prev, ...visibles.current])));
  };

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const medir = () => setExtremos({ inicio: el.scrollLeft < 8, fin: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    medir();
    el.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => { el.removeEventListener("scroll", medir); window.removeEventListener("resize", medir); };
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const ioSeccion = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { cerca.current = true; ioSeccion.disconnect(); cargarVisibles(); }
    }, { rootMargin: "300px 0px" });
    const ioTarjetas = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        const i = Number((e.target as HTMLElement).dataset.i);
        if (e.isIntersecting) visibles.current.add(i); else visibles.current.delete(i);
      });
      cargarVisibles();
    }, { root: el, threshold: 0.35 });
    ioSeccion.observe(el);
    el.querySelectorAll<HTMLElement>(".insta-car__item").forEach((n) => ioTarjetas.observe(n));
    return () => { ioSeccion.disconnect(); ioTarjetas.disconnect(); };
  }, [videos.length]);

  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    const tarjeta = el.querySelector<HTMLElement>(".insta-car__item");
    const paso = tarjeta ? tarjeta.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * paso, behavior: "smooth" });
  };

  return (
    <div className="insta-car" role="region" aria-roledescription="carrusel" aria-label="Videos de Instagram">
      <div className="insta-car__pista" ref={pista} tabIndex={0}>
        {videos.map((v, i) => (
          <div className="insta-car__item" key={v.codigo} data-i={i} aria-label={`Video ${i + 1} de ${videos.length}`}>
            {cargados.has(i) ? (
              <iframe
                title={`Video de Instagram ${i + 1}`}
                src={`https://www.instagram.com/${v.tipo}/${v.codigo}/embed/`}
                scrolling="no"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              />
            ) : (
              <button type="button" className="insta-car__espera" onClick={() => setCargados((p) => new Set(p).add(i))} aria-label={`Cargar video ${i + 1} de Instagram`}>
                <span className="insta-car__play" aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
      </div>
      {videos.length > 1 && (
        <div className="insta-car__nav">
          <button type="button" className="insta-car__btn" onClick={() => mover(-1)} disabled={extremos.inicio} aria-label="Videos anteriores">←</button>
          <button type="button" className="insta-car__btn" onClick={() => mover(1)} disabled={extremos.fin} aria-label="Videos siguientes">→</button>
        </div>
      )}
    </div>
  );
}
