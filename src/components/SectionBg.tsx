import Image from "next/image";

/**
 * Imagen de sección con dirección de arte responsiva:
 * — Escritorio (lg+): fondo a pantalla completa detrás del contenido, con velos.
 * — Teléfono/tablet: la foto es el FONDO GRANDE de la parte superior de la
 *   sección (el encabezado queda sobre ella), difuminada hacia el grafito
 *   por arriba y por abajo para fundirse con la página — sin bordes duros.
 * La sección contenedora debe ser `section relative isolate overflow-hidden`.
 */
export default function SectionBg({
  src,
  objectPosition = "center",
  extraOverlay,
}: {
  src: string;
  objectPosition?: string;
  extraOverlay?: string;
}) {
  return (
    <>
      {/* Escritorio: fondo full-bleed */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          style={{ objectPosition }}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-graphite-950/40" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-graphite-950 via-graphite-950/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-graphite-950 to-transparent" />
        {extraOverlay ? <div className={`absolute inset-0 ${extraOverlay}`} /> : null}
      </div>

      {/* Móvil/tablet: foto grande de fondo en la parte alta, fundida al grafito */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[19rem] overflow-hidden sm:h-[24rem] lg:hidden"
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          style={{ objectPosition }}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-graphite-950/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite-950/60 via-transparent to-graphite-950" />
      </div>
    </>
  );
}
