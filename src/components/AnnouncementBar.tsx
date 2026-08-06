import { getContent } from "@/lib/data";
import { IconPhone, IconClock, IconMapPin } from "./icons";

/** Barra superior de contacto: teléfono, horario y dirección siempre a la vista. */
export default async function AnnouncementBar() {
  const { site } = await getContent();
  const tel = `tel:${site.phoneDisplay.replace(/\s/g, "")}`;

  return (
    <div className="border-b border-gold-500/15 bg-graphite-950 text-white">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 py-2.5 text-[13px] leading-tight">
        <a
          href={tel}
          className="inline-flex items-center gap-1.5 font-medium text-white/85 transition-colors hover:text-gold-200"
        >
          <IconPhone className="h-3.5 w-3.5 text-gold-300" />
          {site.phoneDisplay}
        </a>
        <span className="text-white/25">·</span>
        <span className="inline-flex items-center gap-1.5 text-white/85">
          <IconClock className="h-3.5 w-3.5 text-gold-300" />
          {site.hours}
        </span>
        <span className="hidden text-white/25 sm:inline">·</span>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 text-white/85 underline-offset-4 transition-colors hover:text-gold-200 hover:underline sm:inline-flex"
        >
          <IconMapPin className="h-3.5 w-3.5 text-gold-300" />
          {site.address}
        </a>
      </div>
    </div>
  );
}
