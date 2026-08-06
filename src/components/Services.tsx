import { waHref, type PriceGroup } from "@/lib/content";
import { getContent } from "@/lib/data";
import { ZoneIcon, IconWhatsApp } from "./icons";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

const GROUPS: { id: PriceGroup; label: string; icon: Parameters<typeof ZoneIcon>[0]["zone"] }[] = [
  { id: "rostro", label: "Rostro", icon: "face" },
  { id: "cuerpo", label: "Cuerpo", icon: "chest" },
  { id: "piernas", label: "Piernas y glúteos", icon: "leg" },
  { id: "intima", label: "Zona íntima", icon: "intimate" },
];

export default async function Services() {
  const { site, priceList } = await getContent();

  return (
    <section id="servicios" className="section relative isolate overflow-hidden">
      <SectionBg src="/images/bg-supplies-new.jpg" objectPosition="center 65%" />
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Servicios y precios</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Zonas y servicios para cada piel</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/65">
              Precios claros para ella y para él. Cera italiana de alta
              tecnología en todas las zonas: menos dolor y un acabado más
              prolijo.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {GROUPS.map((g, gi) => {
            const items = priceList.filter((it) => it.group === g.id);
            if (items.length === 0) return null;
            return (
              <Reveal key={g.id} delay={(gi % 2) * 70}>
                <article className="surface p-6">
                  <div className="flex items-center gap-3">
                    <div className="icon-chip h-12 w-12 shrink-0">
                      <ZoneIcon zone={g.icon} className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {g.label}
                    </h3>
                  </div>

                  {/* Encabezado de columnas */}
                  <div className="mt-5 flex items-baseline gap-2 border-b border-white/10 pb-2">
                    <span className="flex-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                      Zona
                    </span>
                    <span className="w-16 shrink-0 text-right text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                      Ella
                    </span>
                    <span className="w-16 shrink-0 text-right text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                      Él
                    </span>
                  </div>

                  <ul className="mt-1">
                    {items.map((it) => (
                      <li
                        key={it.zone}
                        className="flex items-baseline gap-2 py-[7px]"
                      >
                        <span className="text-sm text-white/80">{it.zone}</span>
                        <span
                          aria-hidden
                          className="mx-0.5 mb-1 flex-1 border-b border-dotted border-white/15"
                        />
                        <span className="w-16 shrink-0 text-right text-sm tabular-nums text-white/85">
                          {it.ella || "—"}
                        </span>
                        <span className="w-16 shrink-0 text-right text-sm tabular-nums text-white/85">
                          {it.el || "—"}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="surface mt-10 flex flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center">
            <p className="text-sm text-white/65">
              ¿Dudas con alguna zona o quieres combinar varias? Te cotizamos al
              instante por WhatsApp.
            </p>
            <a
              href={waHref(
                site.whatsapp,
                "¡Hola De-piel! 👋 Quiero consultar valores y disponibilidad.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full shrink-0 sm:w-auto"
            >
              <IconWhatsApp className="h-4 w-4" />
              Consultar y reservar
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
