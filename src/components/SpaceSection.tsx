import { IconCheck } from "./icons";
import Reveal from "./Reveal";
import SectionBg from "./SectionBg";

const points = [
  "Boxes individuales y atención 100% reservada.",
  "Higiene garantizada y material desechable.",
  "Ambiente cómodo y puntual, sin esperas.",
];

export default function SpaceSection() {
  return (
    <section id="espacio" className="section relative isolate overflow-hidden">
      <SectionBg
        src="/images/ambiance.jpg"
        objectPosition="center"
        extraOverlay="bg-gradient-to-r from-graphite-950 via-graphite-950/65 to-transparent"
      />
      <div className="container-x">
        <div className="max-w-xl">
          <Reveal>
            <span className="eyebrow">El espacio</span>
            <h2 className="h2 mt-3">Un ambiente premium, pensado para ti</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              Nada de incomodidad ni miradas. Un espacio íntimo, discreto y de
              primer nivel, donde entras, te relajas y sales impecable.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="mt-7 space-y-3.5">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/85">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold-300/25 bg-gold-400/10 text-gold-300">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
