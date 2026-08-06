import { getContent } from "@/lib/data";
import { IconPlus } from "./icons";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

export default async function Faq() {
  const { faqs } = await getContent();

  return (
    <section className="section relative isolate overflow-hidden">
      <SectionBg
        src="/images/detail.jpg"
        objectPosition="center"
        extraOverlay="bg-graphite-950/45"
      />
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal>
            <span className="eyebrow">Preguntas frecuentes</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Resolvemos tus dudas</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/65">
              ¿Tienes otra consulta? Escríbenos por WhatsApp y te respondemos al
              tiro.
            </p>
          </Reveal>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white transition-colors hover:text-gold-200">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gold-300 transition-transform duration-200 group-open:rotate-45">
                    <IconPlus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
