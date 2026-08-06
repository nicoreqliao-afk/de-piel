import { getContent } from "@/lib/data";
import { IconInstagram, IconArrowUpRight } from "./icons";
import Reveal from "./Reveal";

export default async function Instagram() {
  const { site } = await getContent();

  return (
    <section className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-14 text-center backdrop-blur-sm sm:px-12">
            <div
              className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-gold-500/25 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <span className="eyebrow justify-center">Síguenos</span>
              <h2 className="h2 mx-auto mt-3 max-w-xl">
                Mira nuestro trabajo en Instagram
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/65">
                Antes y después, novedades y nuestro trabajo reciente. Síguenos
                y escríbenos por DM cuando quieras.
              </p>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7"
              >
                <IconInstagram className="h-4 w-4" />
                @{site.instagram}
                <IconArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
