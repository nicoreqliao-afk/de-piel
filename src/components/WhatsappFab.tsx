import { waLink } from "@/lib/content";
import { IconWhatsApp } from "./icons";

/** Botón flotante de WhatsApp, siempre visible. */
export default function WhatsappFab({ href }: { href?: string }) {
  const link = href ?? waLink();
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] py-3.5 pl-3.5 pr-4 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.6)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
      <IconWhatsApp className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Agendar</span>
    </a>
  );
}
