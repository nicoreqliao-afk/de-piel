import Image from "next/image";
import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconCheck, IconWhatsApp } from "./icons";
import Reveal from "./Reveal";

const points = [
  "Cera italiana premium, para todo tipo de vello.",
  "Menos dolor y mínima irritación en cada pasada.",
  "Piel pareja, lisa y duradera por mucho más tiempo.",
];

const duo = [
  {
    src: "/images/bg-depilacion-ella.jpg",
    alt: "Depilación profesional con cera de la pierna de una mujer en el estudio De-piel",
    label: "Ella",
  },
  {
    src: "/images/bg-depilacion.jpg",
    alt: "Depilación profesional con cera de la pierna de un hombre en el estudio De-piel",
    label: "Él",
  },
];

/** Resultados: fotos de ella y de él, lado a lado. */
export default async function SkinBand() {
  const { site } = await getContent();

  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal>
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-gold-200/30 blur-2xl"
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {duo.map((d) => (
                <div
                  key={d.label}
                  className="relative aspect-[3/4] overflow-hidden rounded-[1.6rem] shadow-card ring-1 ring-gold-200/60"
                >
                  <Image
                    src={d.src}
                    alt={d.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 22vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-graphite-950/55 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full border border-gold-300/30 bg-graphite-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-200 backdrop-blur">
                    {d.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <span className="eyebrow">Eficacia real</span>
            <h2 className="h2 mt-3">Resultados que se ven y se sienten</h2>
            <p className="mt-4 text-lg text-white/70">
              No se trata solo de sacar el vello. Es una piel más lisa, pareja y
              cuidada, con una técnica pensada para cada piel — la de ella y la
              de él.
            </p>
            <ul className="mt-6 space-y-3">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 text-white/75"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-300/25 bg-gold-400/10 text-gold-300">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={waHref(site.whatsapp, site.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <IconWhatsApp className="h-4 w-4" />
              Agendar mi sesión
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
