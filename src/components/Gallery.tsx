import Image from "next/image";
import Reveal from "./Reveal";

const photos = [
  {
    src: "/images/hero-studio.jpg",
    alt: "Box de atención de De-piel: camilla, espejo de latón y luz dorada cálida",
    caption: "Box de atención",
  },
  {
    src: "/images/hero-studio-1b.jpg",
    alt: "Sala del estudio De-piel con camilla y frascos sobre mármol",
    caption: "El estudio",
  },
  {
    src: "/images/bg-supplies-new.jpg",
    alt: "Cera italiana, toallas y bowl de latón sobre mármol oscuro",
    caption: "Cera italiana",
  },
];

/** Galería del estudio: fotos en mosaico (scroll horizontal en móvil). */
export default function Gallery() {
  return (
    <section id="galeria" className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">El estudio</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Así se ve De-piel</h2>
          </Reveal>
        </div>

        <div className="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 80} className="w-[78%] shrink-0 snap-center sm:w-auto">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, 33vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-graphite-950/45 via-transparent to-transparent"
                  />
                </div>
                <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                  {p.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
