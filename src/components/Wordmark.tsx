import { site } from "@/lib/content";

/** Logotipo en texto: "Depi" + "-él" en dorado itálico (serif). */
export default function Wordmark({
  className = "",
  onDark = true,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <span
      className={`font-display text-[1.6rem] font-semibold leading-none tracking-tight ${
        onDark ? "text-white" : "text-graphite-900"
      } ${className}`}
    >
      {site.brandFirst}
      <span className={`italic ${onDark ? "text-gold-300" : "text-gold-500"}`}>
        -{site.brandSecond}
      </span>
    </span>
  );
}
