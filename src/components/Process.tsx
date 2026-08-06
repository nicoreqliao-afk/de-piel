import { steps } from "@/lib/content";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

export default function Process() {
  return (
    <section id="como-funciona" className="section relative isolate overflow-hidden">
      <SectionBg src="/images/hero-studio-1b.jpg" objectPosition="center" />
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Cómo funciona</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Tu sesión, paso a paso</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/65">
              Sin complicaciones. Desde que escribes hasta que sales con la piel
              impecable.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80} className="h-full">
              <div className="surface relative h-full p-6">
                <span className="font-display text-4xl font-semibold text-gold-foil">
                  {s.n}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
