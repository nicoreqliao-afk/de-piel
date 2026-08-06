import Image from "next/image";
import { navLinks, waHref } from "@/lib/content";
import { getContent } from "@/lib/data";
import { IconInstagram, IconWhatsApp } from "./icons";
import Wordmark from "./Wordmark";

export default async function Footer() {
  const { site } = await getContent();
  const tel = `tel:${site.phoneDisplay.replace(/\s/g, "")}`;
  const year = new Date().getFullYear();

  const socials = [
    { href: site.instagramUrl, label: "Instagram", Icon: IconInstagram },
    {
      href: waHref(site.whatsapp, site.whatsappMessage),
      label: "WhatsApp",
      Icon: IconWhatsApp,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      {/* Marca de agua editorial */}
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[26vw] font-semibold italic leading-none text-white/[0.03] sm:-bottom-12 lg:text-[17rem]"
      >
        De-piel
      </p>
      <div className="container-x relative py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a
              href="#inicio"
              aria-label={`${site.name} inicio`}
              className="inline-flex items-center gap-3"
            >
              <Image
                src="/images/logo-mark.png"
                alt={site.name}
                width={677}
                height={393}
                className="h-14 w-auto drop-shadow-[0_4px_20px_rgba(205,162,74,0.35)]"
              />
              <Wordmark className="text-[1.8rem]" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              {site.description}
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-gold-300/50 hover:bg-white/5 hover:text-gold-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Navegación</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Contacto</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/55">
              <li>{site.address}</li>
              <li>
                <a href={tel} className="transition-colors hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  @{site.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p>Depilación premium · para él y para ella</p>
        </div>
      </div>
    </footer>
  );
}
