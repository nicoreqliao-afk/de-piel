import { features } from "@/lib/content";
import {
  IconGenders,
  IconShield,
  IconBadge,
  IconDrop,
  IconSparkle,
  IconClock,
} from "./icons";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

const iconMap = {
  male: IconGenders,
  shield: IconShield,
  badge: IconBadge,
  drop: IconDrop,
  sparkle: IconSparkle,
  clock: IconClock,
};

export default function WhyUs() {
  return (
    <section id="por-que" className="section relative isolate overflow-hidden">
      <SectionBg src="/images/bg-products.jpg" objectPosition="center" />
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow">Por qué De-piel</span>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="h2 mt-3">Cuidado premium, hecho para tu piel</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 text-lg text-white/65">
              Nada de incomodidad. Un servicio profesional, discreto y pensado
              únicamente para ti.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap] ?? IconSparkle;
            return (
              <Reveal key={f.title} delay={(i % 3) * 70}>
                <div className="surface surface-hover flex h-full gap-4 p-6">
                  <span className="icon-chip h-12 w-12 shrink-0">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">
                      {f.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
