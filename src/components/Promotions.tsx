import Image from "next/image";
import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconWhatsApp } from "./icons";
import Reveal from "./Reveal";

export default async function Promotions() {
  const { site, promos } = await getContent();

  return (
    <section id="promo" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-graphite-950 px-6 py-14 ring-1 ring-white/10 sm:px-12 sm:py-16">
          {/* Textura de oro líquido, velada en grafito */}
          <Image
            src="/images/bg-gold.jpg"
            alt=""
            fill
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover opacity-[0.35]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-br from-graphite-950/90 via-graphite-950/65 to-graphite-950/30"
          />
          <div
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-500/20 blur-3xl"
            aria-hidden
          />

          <div className="relative">
            <div className="max-w-2xl">
              <Reveal>
                <span className="eyebrow text-gold-300">Promo de apertura</span>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="h2 mt-3">
                  Estrena depi-él con beneficios reales
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-4 text-lg text-white/70">
                  Por nuestra preapertura del {site.opening}, queremos que vivas
                  la experiencia con un precio especial. Cupos limitados.
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {promos.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div
                    className={`flex h-full flex-col rounded-3xl border p-6 ${
                      p.highlight
                        ? "border-gold-400/60 bg-gold-500/10"
                        : "border-white/10 bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        p.highlight
                          ? "bg-gold-400 text-graphite-900"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      {p.tag}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
                      {p.desc}
                    </p>
                    <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-gold-300">
                      <span className="h-1 w-1 rounded-full bg-gold-300" />
                      {p.note}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-10">
                <a
                  href={waHref(
                    site.whatsapp,
                    "¡Hola depi-él! 👋 Quiero reservar mi cupo de apertura y aprovechar el 30% OFF.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <IconWhatsApp className="h-4 w-4" />
                  Reservar mi cupo
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
