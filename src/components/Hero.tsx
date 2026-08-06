import Image from "next/image";
import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconWhatsApp, IconArrowRight, IconMapPin } from "./icons";
import Reveal from "./Reveal";

const trust = ["Cera italiana", "Para él y para ella", "Resultados duraderos"];

export default async function Hero() {
  const { site } = await getContent();

  return (
    <section
      id="inicio"
      className="relative isolate -mt-16 overflow-hidden bg-graphite-950 sm:-mt-20 lg:flex lg:min-h-[100svh] lg:items-end"
    >
      {/* Vitrina real del estudio (aún con la señalética anterior):
          — móvil/tablet: franja de foto completa (en flujo), texto debajo
          — escritorio: fondo full-bleed a pantalla completa */}
      <div
        aria-hidden
        className="relative mt-16 aspect-video w-full overflow-hidden sm:mt-20 sm:aspect-[21/10] lg:absolute lg:inset-0 lg:-z-10 lg:mt-0 lg:aspect-auto"
      >
        <Image
          src="/images/vitrina-neon.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[43%_45%]"
        />
        <div className="absolute inset-0 hidden bg-graphite-950/30 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950 via-graphite-950/25 to-transparent lg:via-graphite-950/60" />
        <div className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-graphite-950/70 to-transparent lg:block" />
      </div>

      <div className="container-x relative -mt-14 w-full pb-16 text-center sm:-mt-16 lg:mt-0 lg:pb-24 lg:pt-32">
        <Reveal>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold-300/90 transition-colors hover:text-gold-200 sm:text-xs sm:tracking-[0.32em]"
          >
            <IconMapPin className="h-3.5 w-3.5 shrink-0" />
            {site.address}
          </a>
        </Reveal>

        <Reveal delay={90}>
          <h1 className="mx-auto mt-5 max-w-4xl text-balance font-display text-[2.15rem] font-medium leading-[1.06] tracking-tight text-white sm:mt-7 sm:text-6xl sm:leading-[1.03] lg:text-[4.6rem] xl:max-w-5xl xl:text-[5.1rem]">
            Depilación premium{" "}
            <span className="italic font-normal text-gold-200">para tu piel</span>
          </h1>
        </Reveal>

        <Reveal delay={170}>
          <p className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-white/75">
            Cera italiana de alta tecnología para él y para ella, en un espacio
            privado y discreto. Menos dolor, máxima pulcritud y resultados que
            duran.
          </p>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={waHref(site.whatsapp, site.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <IconWhatsApp className="h-4 w-4" />
              Agendar por WhatsApp
            </a>
            <a href="#servicios" className="btn-on-dark w-full sm:w-auto">
              Ver servicios
              <IconArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={330}>
          <p className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-[0.7rem]">
            {trust.map((t, i) => (
              <span key={t} className="inline-flex items-center gap-x-3">
                {i > 0 && <span className="text-gold-300/60">·</span>}
                {t}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
