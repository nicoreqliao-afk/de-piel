// =============================================================
//  De-piel · CONTENIDO EDITABLE (server-only)
//  Lee data/content.json (editado desde /admin) y lo mezcla con
//  los valores por defecto de content.ts. Si no existe el JSON,
//  el sitio funciona igual con los defaults.
// =============================================================
import { promises as fs } from "fs";
import path from "path";
import {
  site as siteDefaults,
  services as servicesDefaults,
  combos as combosDefaults,
  promos as promosDefaults,
  faqs as faqsDefaults,
  priceList as priceListDefaults,
  type Service,
  type Combo,
  type Promo,
  type Faq,
  type PriceItem,
  type PriceGroup,
} from "./content";

export type SiteInfo = typeof siteDefaults;

export type SiteContent = {
  site: SiteInfo;
  services: Service[];
  priceList: PriceItem[];
  combos: Combo[];
  promos: Promo[];
  faqs: Faq[];
};

const PRICE_GROUPS: PriceGroup[] = ["rostro", "cuerpo", "piernas", "intima"];

export const DATA_FILE = path.join(process.cwd(), "data", "content.json");

const SERVICE_ICONS: Service["icon"][] = [
  "back",
  "chest",
  "underarm",
  "arm",
  "leg",
  "intimate",
  "glutes",
  "face",
];

const defaults = (): SiteContent => ({
  site: { ...siteDefaults },
  services: servicesDefaults.map((x) => ({ ...x })),
  priceList: priceListDefaults.map((x) => ({ ...x })),
  combos: combosDefaults.map((x) => ({ ...x, items: [...x.items] })),
  promos: promosDefaults.map((x) => ({ ...x })),
  faqs: faqsDefaults.map((x) => ({ ...x })),
});

const str = (v: unknown, max = 400) =>
  String(v ?? "")
    .slice(0, max)
    .trim();

/** Normaliza y valida un contenido recibido (del JSON o del panel). */
export function sanitizeContent(raw: unknown): SiteContent {
  const base = defaults();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;

  // ---- Sitio (solo campos editables; el resto queda por defecto) ----
  const rs = (r.site ?? {}) as Record<string, unknown>;
  const instagram = str(rs.instagram, 60) || base.site.instagram;
  const whatsapp =
    String(rs.whatsapp ?? "").replace(/\D/g, "").slice(0, 15) ||
    base.site.whatsapp;
  const mapsRaw = str(rs.mapsUrl, 400);
  base.site = {
    ...base.site,
    phoneDisplay: str(rs.phoneDisplay, 30) || base.site.phoneDisplay,
    whatsapp,
    whatsappMessage: str(rs.whatsappMessage, 300) || base.site.whatsappMessage,
    instagram,
    instagramUrl: `https://instagram.com/${instagram}`,
    address: str(rs.address, 160) || base.site.address,
    mapsUrl: mapsRaw.startsWith("https://") ? mapsRaw : base.site.mapsUrl,
    opening: str(rs.opening, 80) || base.site.opening,
    promoHeadline: str(rs.promoHeadline, 120) || base.site.promoHeadline,
    hours: str(rs.hours, 80) || base.site.hours,
  };

  // ---- Servicios ----
  if (Array.isArray(r.services)) {
    const list = (r.services as unknown[])
      .slice(0, 24)
      .map((x) => {
        const o = (x ?? {}) as Record<string, unknown>;
        const icon = SERVICE_ICONS.includes(o.icon as Service["icon"])
          ? (o.icon as Service["icon"])
          : "back";
        return {
          icon,
          title: str(o.title, 80),
          desc: str(o.desc, 240),
          price: str(o.price, 40),
        };
      })
      .filter((x) => x.title.length > 0);
    if (list.length) base.services = list;
  }

  // ---- Carta de precios (Ella / Él) ----
  if (Array.isArray(r.priceList)) {
    const list = (r.priceList as unknown[])
      .slice(0, 60)
      .map((x) => {
        const o = (x ?? {}) as Record<string, unknown>;
        const group = PRICE_GROUPS.includes(o.group as PriceGroup)
          ? (o.group as PriceGroup)
          : "cuerpo";
        return {
          zone: str(o.zone, 60),
          group,
          ella: str(o.ella, 20),
          el: str(o.el, 20),
        };
      })
      .filter((x) => x.zone.length > 0 && (x.ella || x.el));
    if (list.length) base.priceList = list;
  }

  // ---- Combos ----
  if (Array.isArray(r.combos)) {
    const list = (r.combos as unknown[])
      .slice(0, 12)
      .map((x) => {
        const o = (x ?? {}) as Record<string, unknown>;
        const items = Array.isArray(o.items)
          ? (o.items as unknown[]).map((it) => str(it, 60)).filter(Boolean)
          : [];
        return {
          name: str(o.name, 80),
          items,
          before: str(o.before, 30),
          price: str(o.price, 30),
          highlight: o.highlight === true,
        };
      })
      .filter((x) => x.name.length > 0);
    if (list.length) base.combos = list;
  }

  // ---- Promos ----
  if (Array.isArray(r.promos)) {
    const list = (r.promos as unknown[])
      .slice(0, 8)
      .map((x) => {
        const o = (x ?? {}) as Record<string, unknown>;
        return {
          tag: str(o.tag, 50),
          title: str(o.title, 100),
          desc: str(o.desc, 300),
          note: str(o.note, 80),
          highlight: o.highlight === true,
        };
      })
      .filter((x) => x.title.length > 0);
    if (list.length) base.promos = list;
  }

  // ---- FAQ ----
  if (Array.isArray(r.faqs)) {
    const list = (r.faqs as unknown[])
      .slice(0, 20)
      .map((x) => {
        const o = (x ?? {}) as Record<string, unknown>;
        return { q: str(o.q, 160), a: str(o.a, 600) };
      })
      .filter((x) => x.q.length > 0 && x.a.length > 0);
    if (list.length) base.faqs = list;
  }

  return base;
}

/** Contenido vigente del sitio: JSON editado si existe, defaults si no. */
export async function getContent(): Promise<SiteContent> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return sanitizeContent(JSON.parse(raw));
  } catch {
    return defaults();
  }
}
