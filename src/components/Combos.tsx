import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconCheck, IconWhatsApp, IconArrowRight } from "./icons";
import Reveal from "./Reveal";

export default async function Combos() {
  const { site, combos } = await getContent();

  return (
    <section id="combos" className="section">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Packs de zonas</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Combos que rinden más</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/65">
              Combina varias zonas en una sola sesión. Estos son nuestros packs
              más pedidos, con su valor por pack.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {combos.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 70}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-6 backdrop-blur-md transition-all duration-200 hover:-translate-y-1 ${
                  c.highlight
                    ? "border-gold-400/50 bg-gold-500/[0.08] shadow-[0_24px_70px_-34px_rgba(205,162,74,0.55)]"
                    : "border-white/10 bg-graphite-900/45 hover:border-gold-300/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                    Pack
                  </span>
                  {c.highlight && (
                    <span className="rounded-full bg-gold-400 px-2.5 py-1 text-[11px] font-semibold text-graphite-900">
                      Más pedido
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {c.name}
                </h3>

                <ul className="mt-4 space-y-2">
                  {c.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2 text-sm text-white/70"
                    >
                      <IconCheck className="h-4 w-4 shrink-0 text-gold-300" />
                      {it}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <p className="text-xs uppercase tracking-wide text-white/45">
                    Valor pack
                  </p>
                  <p className="font-display text-3xl font-semibold text-gold-200">
                    {c.price}
                  </p>
                  <a
                    href={waHref(
                      site.whatsapp,
                      `¡Hola De-piel! 👋 Quiero el pack ${c.name} (${c.price}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                      c.highlight
                        ? "bg-gold-400 text-graphite-900 hover:bg-gold-300"
                        : "border border-white/15 bg-white/[0.04] text-white hover:border-gold-300/50 hover:bg-white/[0.1]"
                    }`}
                  >
                    <IconWhatsApp className="h-4 w-4" />
                    Reservar pack
                  </a>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Pack a medida */}
          <Reveal delay={140}>
            <a
              href={waHref(
                site.whatsapp,
                "¡Hola De-piel! 👋 Quiero armar un pack a mi medida.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-center rounded-3xl border border-dashed border-gold-300/30 bg-white/[0.02] p-6 transition-colors hover:border-gold-300/60 hover:bg-white/[0.04]"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                A tu medida
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                Arma tu propio combo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                ¿Otra combinación de zonas? Te armamos un pack personalizado a
                tu medida.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
                Cotizar por WhatsApp
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
