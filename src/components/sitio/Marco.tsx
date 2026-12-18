import { Cabecera } from "@/components/sitio/Cabecera";
import { Pie } from "@/components/sitio/Pie";
import { Movimiento } from "@/components/sitio/Movimiento";
import { TextosProvider } from "@/components/sitio/TextosContexto";
import { obtenerContenido, obtenerSitio, obtenerTextos } from "@/lib/datos";

/** Estructura común del sitio público (cabecera, contenido, pie). La usan el layout del sitio y la página 404. */
export async function Marco({ children }: { children: React.ReactNode }) {
  const [{ sitio }, textos, contenido] = await Promise.all([obtenerSitio(), obtenerTextos(), obtenerContenido()]);
  // El color de acento se configura desde el panel (Configuración → Identidad).
  const acento = /^#[0-9a-f]{6}$/i.test(sitio.color_acento) ? sitio.color_acento : "#1d5c66";
  // Secciones del inicio que se ocultan mientras no tengan contenido publicado.
  const ocultar = contenido.casos.length === 0 ? ["/#resultados"] : [];
  return (
    <>
      <style>{`:root{--color-accent:${acento}}`}</style>
      <TextosProvider textos={textos}>
        <a className="skip t-label" href="#main">Saltar al contenido</a>
        <Cabecera nombre={sitio.nombre_comercial} logo={sitio.logotipo_url} ocultar={ocultar} />
        <main id="main">{children}</main>
        <Pie sitio={sitio} tx={textos} />
        <Movimiento />
      </TextosProvider>
    </>
  );
}
