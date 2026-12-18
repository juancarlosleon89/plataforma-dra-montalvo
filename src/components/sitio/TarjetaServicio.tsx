import Link from "next/link";
import { Foto, Logo, NavLink, Tag } from "@/components/ui";
import type { Servicio } from "@/lib/tipos";
import type { Textos } from "@/lib/textos";

/** Tarjeta de tratamiento (ProductCard en Figma). */
export function TarjetaServicio({ s, tx: t, logo, mostrarDestacado = true }:
  { s: Servicio; tx: Textos; logo?: string | null; mostrarDestacado?: boolean }) {
  return (
    <article className="card" data-cat={s.categoria_id ?? ""}>
      <Link href={`/tratamientos/${s.slug}`} className="card__media" aria-label={s.nombre}>
        {s.imagen_url
          ? <Foto src={s.imagen_url} alt="" fill sizes="(max-width: 599px) calc(100vw - 40px), (max-width: 1023px) 50vw, 33vw" />
          : <SinImagen nombre={s.nombre} logo={logo} />}
      </Link>
      <div className="card__line t-label">
        <Link href={`/tratamientos/${s.slug}`}>{s.nombre}{mostrarDestacado && s.destacado && <Tag>{t["tarjeta.destacado"]}</Tag>}</Link>
        {s.mostrar_precio && s.precio != null && <span>USD {Number(s.precio).toFixed(2)}</span>}
      </div>
      {s.descripcion && <p className="t-body-s soft">{s.descripcion}</p>}
      <div className="card__ctas">
        {s.reservable && <Link className="cta cta--small t-button" href={`/agendar?servicio=${s.slug}`}>{t["tarjeta.agendar"]}</Link>}
        <NavLink href={`/tratamientos/${s.slug}`}>{t["tarjeta.ver"]}</NavLink>
      </div>
    </article>
  );
}

/** Relleno de marca para tratamientos sin fotografía: el logotipo del consultorio (o la inicial si no hay logotipo). */
export function SinImagen({ nombre, logo }: { nombre: string; logo?: string | null }) {
  return logo
    ? <Logo src={logo} className="card__marca" />
    : <span className="card__mono" aria-hidden="true">{nombre.charAt(0)}</span>;
}
