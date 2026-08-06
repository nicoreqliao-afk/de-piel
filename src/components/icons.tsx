import type { SVGProps } from "react";
import type { Service } from "@/lib/content";

type IconProps = SVGProps<SVGSVGElement>;

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconWhatsApp({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden {...p}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function IconCheck({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function IconStar({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden {...p}>
      <path d="M12 2.5l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 16.8 6.1 19.9l1.3-6.3L2.7 9.3l6.3-.7L12 2.5Z" />
    </svg>
  );
}

export function IconArrowRight({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowUpRight({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function IconMapPin({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function IconClock({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function IconPhone({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M5 4h3l2 5-2 1.5a11 11 0 0 0 5 5L18 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 5 6 2 2 0 0 1 5 4Z" />
    </svg>
  );
}

export function IconMail({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 5.5L20 7" />
    </svg>
  );
}

export function IconInstagram({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconTikTok({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden {...p}>
      <path d="M16.5 3c.3 2.2 1.6 3.7 3.8 3.9v2.6c-1.3.1-2.5-.3-3.8-1v5.7a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.7a3 3 0 1 0 2.1 2.9V3h2.7Z" />
    </svg>
  );
}

export function IconMenu({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconShield({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconSparkle({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M12 3c.6 3.8 1.7 5 5.5 5.5-3.8.6-5 1.7-5.5 5.5-.6-3.8-1.7-5-5.5-5.5C10.3 8 11.4 6.8 12 3Z" />
      <path d="M18.5 14c.3 1.8.9 2.4 2.7 2.7-1.8.3-2.4.9-2.7 2.7-.3-1.8-.9-2.4-2.7-2.7 1.8-.3 2.4-.9 2.7-2.7Z" />
    </svg>
  );
}

export function IconDrop({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3Z" />
    </svg>
  );
}

export function IconBadge({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <circle cx="12" cy="9" r="6" />
      <path d="m9 14-1.5 7L12 19l4.5 2L15 14" />
      <path d="m12 6 1 2 2 .3-1.5 1.4.4 2L12 11l-1.9 1 .4-2L9 8.3 11 8l1-2Z" />
    </svg>
  );
}

export function IconMale({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <circle cx="10" cy="14" r="6" />
      <path d="M14.5 9.5 20 4m-5 0h5v5" />
    </svg>
  );
}

/** Símbolos ♂ y ♀ entrelazados: atención para él y para ella. */
export function IconGenders({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <circle cx="9" cy="10.5" r="4.5" />
      <path d="M12.2 7.3 17 2.5m-4.2 0H17v4.2" />
      <path d="M9 15v6M6.5 18.5h5" />
    </svg>
  );
}

export function IconPlus({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconQuote({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden {...p}>
      <path d="M9.5 6C6.5 7 5 9.3 5 13v5h6v-7H8c0-2 .6-3.2 2.4-4L9.5 6Zm9 0c-3 1-4.5 3.3-4.5 7v5h6v-7h-3c0-2 .6-3.2 2.4-4L18.5 6Z" />
    </svg>
  );
}

export function IconCalendar({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <rect x="3.5" y="5" width="17" height="16" rx="3" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function IconTag({ className, ...p }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...line} aria-hidden {...p}>
      <path d="M3.5 12.5 12 4h7v7l-8.5 8.5a2 2 0 0 1-2.8 0l-4.2-4.2a2 2 0 0 1 0-2.8Z" />
      <circle cx="15.5" cy="8.5" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

const FIG_BASE = "#CFC2A6";
const FIG_HI = "#DCBE6E";
const FIG_FILL = "rgba(205,162,74,0.22)";

/** Ícono de figura masculina con la zona resaltada en acero. */
export function ZoneIcon({
  zone,
  className,
}: {
  zone: Service["icon"];
  className?: string;
}) {
  if (zone === "face") {
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
        <circle cx="32" cy="27" r="14" stroke={FIG_BASE} strokeWidth="2.6" />
        <path d="M21 23c2-1.6 5-1.6 7.5 0" stroke={FIG_HI} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M35.5 23c2.5-1.6 5.5-1.6 7.5 0" stroke={FIG_HI} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M32 29v4" stroke={FIG_BASE} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M28 36c1.6 1.6 6.4 1.6 8 0" stroke={FIG_BASE} strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      {/* Figura base */}
      <circle cx="32" cy="11" r="5.5" stroke={FIG_BASE} strokeWidth="2.6" />
      <rect x="22.5" y="18" width="19" height="24" rx="6.5" stroke={FIG_BASE} strokeWidth="2.6" />
      <rect x="13.5" y="19" width="6.5" height="22" rx="3.2" stroke={FIG_BASE} strokeWidth="2.6" />
      <rect x="44" y="19" width="6.5" height="22" rx="3.2" stroke={FIG_BASE} strokeWidth="2.6" />
      <rect x="24" y="44" width="7" height="16" rx="3.4" stroke={FIG_BASE} strokeWidth="2.6" />
      <rect x="33" y="44" width="7" height="16" rx="3.4" stroke={FIG_BASE} strokeWidth="2.6" />

      {/* Zona resaltada */}
      {zone === "back" && (
        <rect x="22.5" y="18" width="19" height="13" rx="6.5" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
      )}
      {zone === "chest" && (
        <rect x="22.5" y="18" width="19" height="21" rx="6.5" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
      )}
      {zone === "underarm" && (
        <>
          <circle cx="22" cy="23" r="2.8" fill={FIG_HI} />
          <circle cx="42" cy="23" r="2.8" fill={FIG_HI} />
        </>
      )}
      {zone === "arm" && (
        <>
          <rect x="13.5" y="19" width="6.5" height="22" rx="3.2" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
          <rect x="44" y="19" width="6.5" height="22" rx="3.2" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
        </>
      )}
      {zone === "leg" && (
        <>
          <rect x="24" y="44" width="7" height="16" rx="3.4" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
          <rect x="33" y="44" width="7" height="16" rx="3.4" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
        </>
      )}
      {zone === "intimate" && (
        <rect x="27" y="34" width="10" height="8" rx="3.2" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
      )}
      {zone === "glutes" && (
        <rect x="22.5" y="30" width="19" height="12" rx="5.5" fill={FIG_FILL} stroke={FIG_HI} strokeWidth="2.8" />
      )}
    </svg>
  );
}
