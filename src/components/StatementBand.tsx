import Image from "next/image";
import { waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconWhatsApp } from "./icons";
import Reveal from "./Reveal";

/** Franja de cita sobre una imagen de fondo, graduada en grafito + dorado. */
export default async function StatementBand() {
  const { site } = await getContent();

  return (
    <section className="relative isolate overflow-hidden border-y border-white/10">
      {/* Imagen de fondo estática */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/bg-piel-ella.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-[0.55]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-graphite-950 via-graphite-950/85 to-graphite-950"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 60% at 50% 50%, transparent, rgba(11,12,14,0.88))",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-44 w-[30rem] -translate-x-1/2 rounded-full bg-gold-500/20 blur-3xl" />
      </div>

      <div className="container-x relative py-20 text-center sm:py-28">
        <Reveal>
          <span className="eyebrow justify-center">Premium skin studio</span>
          <div className="rule-gold mx-auto mt-6 h-px w-16" />
          <p className="mx-auto mt-7 max-w-3xl text-balance font-display text-[1.7rem] font-medium italic leading-snug text-white sm:text-4xl lg:text-[2.7rem]">
            Sentirte bien{" "}
            <span className="text-gold-foil">en tu piel</span>.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Depilación profesional para él y para ella, discreta y hecha a tu
            medida. Sin vergüenza y sin vueltas.
          </p>
          <a
            href={waHref(site.whatsapp, site.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            <IconWhatsApp className="h-4 w-4" />
            Agendar por WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
