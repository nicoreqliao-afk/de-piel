import { pillars } from "@/lib/content";
import { IconGenders, IconDrop, IconSparkle, IconShield } from "./icons";
import Reveal from "./Reveal";

const iconMap = {
  male: IconGenders,
  drop: IconDrop,
  sparkle: IconSparkle,
  shield: IconShield,
};

/** Banda de pilares de marca: fina, editorial, con divisores de línea. */
export default function Stats() {
  return (
    <section className="border-y border-white/10 bg-graphite-950/40 backdrop-blur-sm">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
        {pillars.map((p, i) => {
          const Icon = iconMap[p.icon as keyof typeof iconMap] ?? IconSparkle;
          return (
            <Reveal
              key={p.title}
              delay={i * 80}
              className="lg:first:pl-0 lg:last:pr-0 lg:px-8"
            >
              <div className="flex items-start gap-3">
                <span className="icon-chip h-10 w-10 shrink-0 rounded-xl">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[15px] font-semibold leading-snug text-white">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/50">
                    {p.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
