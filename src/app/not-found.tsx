import type { Metadata } from "next";
import { Cta, Rotulo } from "@/components/ui";
import { Marco } from "@/components/sitio/Marco";

export const metadata: Metadata = { title: "Página no encontrada" };

/** Página 404 con la identidad del sitio (cabecera, pie y enlaces útiles). */
export default function NoEncontrada() {
  return (
    <Marco>
      <section className="section page-top narrow center no-encontrada" aria-labelledby="nf-title">
        <Rotulo>Error 404</Rotulo>
        <h1 id="nf-title" className="t-display">No encontramos esta página.</h1>
        <p className="t-body soft">Puede que el enlace esté mal escrito o que la página ya no exista.</p>
        <div className="no-encontrada__ctas">
          <Cta href="/"><span>Ir al inicio</span></Cta>
          <Cta href="/agendar" variante="contorno"><span>Agendar cita</span></Cta>
        </div>
      </section>
    </Marco>
  );
}
