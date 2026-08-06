import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import {
  IconWhatsApp,
  IconMapPin,
  IconClock,
  IconPhone,
  IconInstagram,
  IconArrowUpRight,
} from "./icons";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

export default async function Contact() {
  const { site } = await getContent();
  const tel = `tel:${site.phoneDisplay.replace(/\s/g, "")}`;

  return (
    <section id="contacto" className="section relative isolate overflow-hidden">
      {/* Edificio Caracol de noche: la ubicación real, de fondo */}
      <SectionBg src="/images/edificio-noche.jpg" objectPosition="45% 35%" />
      <div className="container-x grid gap-8 lg:grid-cols-2">
        {/* Tarjeta CTA */}
        <Reveal>
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-graphite-950/85 p-8 backdrop-blur-md sm:p-10">
            <div
              className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-gold-500/25 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <span className="eyebrow text-gold-300">Agenda tu hora</span>
              <h2 className="mt-3 font-display text-[1.8rem] font-semibold leading-tight tracking-tight text-white sm:text-[2.6rem]">
                ¿Listo para tu primera sesión?
              </h2>
              <p className="mt-4 max-w-md text-white/70">
                Escríbenos por WhatsApp, cuéntanos qué zona quieres trabajar y
                agenda tu hora al instante.
              </p>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a
                href={waHref(site.whatsapp, site.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <IconWhatsApp className="h-4 w-4" />
                Agendar por WhatsApp
              </a>
              <a href={tel} className="btn-on-dark">
                <IconPhone className="h-4 w-4" />
                Llamar
              </a>
            </div>
          </div>
        </Reveal>

        {/* Info práctica */}
        <Reveal delay={120}>
          <div className="grid h-full content-start gap-4">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-3xl border border-white/10 bg-graphite-950/75 p-6 backdrop-blur-md transition-colors hover:border-gold-300/40"
            >
              <span className="icon-chip h-11 w-11 shrink-0">
                <IconMapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">Dónde estamos</p>
                <p className="mt-1 text-sm text-white/55">{site.address}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-gold-300">
                  Ver en Google Maps
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-graphite-950/75 p-6 backdrop-blur-md">
              <span className="icon-chip h-11 w-11 shrink-0">
                <IconClock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">Horario de atención</p>
                <p className="mt-1 text-sm text-white/55">
                  {site.hours} Agenda tu hora por WhatsApp.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={tel}
                className="flex items-center gap-3 rounded-3xl border border-white/10 bg-graphite-950/75 p-5 backdrop-blur-md transition-colors hover:border-gold-300/40"
              >
                <span className="icon-chip h-10 w-10 shrink-0">
                  <IconPhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-white/45">WhatsApp</p>
                  <p className="text-sm font-medium text-white">
                    {site.phoneDisplay}
                  </p>
                </div>
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-3xl border border-white/10 bg-graphite-950/75 p-5 backdrop-blur-md transition-colors hover:border-gold-300/40"
              >
                <span className="icon-chip h-10 w-10 shrink-0">
                  <IconInstagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-white/45">Instagram</p>
                  <p className="text-sm font-medium text-white">
                    @{site.instagram}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
