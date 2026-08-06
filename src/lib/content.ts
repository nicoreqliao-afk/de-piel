// =============================================================
//  De-piel · CONTENIDO DEL SITIO
//  Todos los textos y datos editables están aquí.
//  Datos reales tomados de los flyers de preapertura.
//  ⚠️ PENDIENTE de confirmar: ciudad/comuna exacta y horarios.
// =============================================================

export const site = {
  name: "De-piel",
  brandFirst: "De",
  brandSecond: "piel",
  city: "Talca",
  tagline: "Cuidado premium de la piel",
  positioning: "Premium Skin Studio",
  description:
    "Depilación premium para él y para ella. Cera italiana de alta tecnología, menos dolor y resultados duraderos, en un espacio privado pensado para ti.",

  // ---- Contacto (real) ----
  phoneDisplay: "+56 9 5775 2672",
  whatsapp: "56957752672", // solo números, con código país
  whatsappMessage: "¡Hola De-piel! 👋 Quiero agendar mi hora.",
  hours: "9:00 a 18:00 hrs.",
  instagram: "depi.el_",
  instagramUrl: "https://instagram.com/depi.el_",

  // ---- Ubicación (real) ----
  address: "Edificio Caracol, Oficina 23 · Talca",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Edificio+Caracol+Talca",

  // ---- Apertura / lanzamiento ----
  opening: "Miércoles 24 de junio",
  openingShort: "Apertura 24 jun",
  promoHeadline: "30% OFF en tu primera sesión",
};

/** Construye un link de WhatsApp con mensaje opcional. */
export const waLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message ?? site.whatsappMessage)}`;

/** Variante explícita: link de WhatsApp para un número/mensaje dados (contenido editable). */
export const waHref = (whatsapp: string, message: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

// ---- Navegación ----
export const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Combos", href: "#combos" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Por qué De-piel", href: "#por-que" },
  { label: "Contacto", href: "#contacto" },
];

// ---- Pilares de marca (diferenciadores reales) ----
export const pillars = [
  {
    icon: "male",
    title: "Para él y para ella",
    desc: "Atención privada, pensada para cada persona.",
  },
  {
    icon: "drop",
    title: "Cera italiana",
    desc: "Alta tecnología para todo tipo de vello.",
  },
  {
    icon: "sparkle",
    title: "Menos dolor",
    desc: "Máxima pulcritud y mínima molestia.",
  },
  {
    icon: "shield",
    title: "Resultados duraderos",
    desc: "Piel pareja por mucho más tiempo.",
  },
];

// ---- Servicios / zonas ----
export type Service = {
  icon: "back" | "chest" | "underarm" | "arm" | "leg" | "intimate" | "glutes" | "face";
  title: string;
  desc: string;
  price: string;
};

export const services: Service[] = [
  {
    icon: "back",
    title: "Espalda y hombros",
    desc: "La zona más pedida. Piel lisa, pareja y sin irritación.",
    price: "$11.000",
  },
  {
    icon: "chest",
    title: "Pecho y abdomen",
    desc: "Pecho $7.500 y abdomen completo $8.500. Torso prolijo y natural.",
    price: "Desde $7.500",
  },
  {
    icon: "face",
    title: "Cuello",
    desc: "Contorno limpio y definido en cuello y nuca.",
    price: "$5.000",
  },
  {
    icon: "underarm",
    title: "Axilas",
    desc: "Rápido, higiénico y cómodo. Listo en minutos.",
    price: "$4.500",
  },
  {
    icon: "glutes",
    title: "Glúteos",
    desc: "Discreto y cómodo, en un ambiente reservado.",
    price: "$8.000",
  },
  {
    icon: "glutes",
    title: "Interglúteos",
    desc: "Zona interglútea, con total discreción y profesionalismo.",
    price: "$10.000",
  },
  {
    icon: "intimate",
    title: "Zona íntima",
    desc: "Para él y para ella, con total privacidad y profesionalismo.",
    price: "$15.000",
  },
  {
    icon: "leg",
    title: "Piernas",
    desc: "Completas o media pierna. Piel lisa y pareja por semanas.",
    price: "Consultar",
  },
  {
    icon: "arm",
    title: "Brazos",
    desc: "Brazos completos o medios, según lo que prefieras.",
    price: "Consultar",
  },
  {
    icon: "face",
    title: "Rostro y perfilado",
    desc: "Cejas $3.000 · Nariz $2.000 · Oídos $2.500 · Patillas $4.000 · Mejillas $5.000.",
    price: "Desde $2.000",
  },
];

// ---- Carta de precios por zona (Ella / Él) · de los listados oficiales ----
export type PriceGroup = "rostro" | "cuerpo" | "piernas" | "intima";
export type PriceItem = {
  zone: string;
  group: PriceGroup;
  /** Precio damas (vacío si no aplica) */
  ella: string;
  /** Precio varón (vacío si no aplica) */
  el: string;
};

export const priceList: PriceItem[] = [
  // Rostro
  { zone: "Cara completa", group: "rostro", ella: "$12.000", el: "$15.000" },
  { zone: "Bozo", group: "rostro", ella: "$2.500", el: "$3.000" },
  { zone: "Frente", group: "rostro", ella: "$2.500", el: "$2.800" },
  { zone: "Cejas", group: "rostro", ella: "$3.000", el: "$3.000" },
  { zone: "Patillas", group: "rostro", ella: "$3.000", el: "$4.000" },
  { zone: "Pómulos", group: "rostro", ella: "$2.000", el: "$2.500" },
  { zone: "Mentón", group: "rostro", ella: "$2.000", el: "$4.000" },
  { zone: "Nariz", group: "rostro", ella: "$1.500", el: "$2.500" },
  { zone: "Mejillas", group: "rostro", ella: "$3.000", el: "$5.000" },
  { zone: "Cuello", group: "rostro", ella: "$2.800", el: "$5.000" },
  { zone: "Oídos", group: "rostro", ella: "", el: "$2.500" },
  // Cuerpo
  { zone: "Axilas", group: "cuerpo", ella: "$3.000", el: "$4.500" },
  { zone: "Brazos completos", group: "cuerpo", ella: "$5.000", el: "$8.000" },
  { zone: "Brazo medio", group: "cuerpo", ella: "$4.000", el: "$6.000" },
  { zone: "Manos", group: "cuerpo", ella: "$2.500", el: "$4.000" },
  { zone: "Pecho / tórax", group: "cuerpo", ella: "", el: "$7.500" },
  { zone: "Abdomen completo", group: "cuerpo", ella: "$5.500", el: "$8.500" },
  { zone: "Abdomen bajo", group: "cuerpo", ella: "$3.500", el: "$6.500" },
  { zone: "Espalda completa", group: "cuerpo", ella: "$6.000", el: "$12.000" },
  { zone: "Espalda media / baja", group: "cuerpo", ella: "$4.000", el: "$7.000" },
  { zone: "Hombros", group: "cuerpo", ella: "", el: "$5.000" },
  { zone: "Cuerpo completo", group: "cuerpo", ella: "", el: "$80.000" },
  // Piernas y glúteos
  { zone: "Pierna completa", group: "piernas", ella: "$7.000", el: "$13.000" },
  { zone: "Pierna media", group: "piernas", ella: "$4.500", el: "$8.000" },
  { zone: "Glúteos", group: "piernas", ella: "$5.000", el: "$8.000" },
  { zone: "Interglúteos", group: "piernas", ella: "$6.500", el: "$12.000" },
  // Zona íntima
  { zone: "Rebaje completo", group: "intima", ella: "$7.000", el: "" },
  { zone: "Rebaje largo", group: "intima", ella: "$5.000", el: "" },
  { zone: "Zona genital completa", group: "intima", ella: "", el: "$15.000" },
  { zone: "Zona genital media", group: "intima", ella: "", el: "$12.000" },
];

// ---- Combos / packs con descuento (30% sobre el valor por separado) ----
export type Combo = {
  name: string;
  items: string[];
  before: string;
  price: string;
  highlight?: boolean;
};

export const combos: Combo[] = [
  {
    name: "Torso completo",
    items: ["Pecho / tórax", "Axilas", "Abdomen completo"],
    before: "$20.500",
    price: "$14.350",
    highlight: true,
  },
  {
    name: "Espalda + Cuello",
    items: ["Espalda", "Cuello"],
    before: "$16.000",
    price: "$11.200",
  },
  {
    name: "Glúteos + Interglúteos",
    items: ["Glúteos", "Interglúteos"],
    before: "$18.000",
    price: "$12.600",
  },
  {
    name: "Zona íntima + Glúteo",
    items: ["Zona genital", "Zona glúteo"],
    before: "$25.000",
    price: "$17.500",
  },
  {
    name: "Rostro completo",
    items: ["Cejas", "Nariz", "Oídos", "Patillas", "Mejillas"],
    before: "$16.500",
    price: "$11.500",
  },
];

// ---- Pasos (cómo funciona) ----
export const steps = [
  {
    n: "01",
    title: "Agenda por WhatsApp",
    desc: "Eliges la zona y el horario que más te acomode en segundos.",
  },
  {
    n: "02",
    title: "Te recibimos en privado",
    desc: "Box individual, ambiente cómodo y discreto. Cero incomodidad.",
  },
  {
    n: "03",
    title: "Sesión con cera italiana",
    desc: "Técnica rápida y precisa, con menos dolor y máxima pulcritud.",
  },
  {
    n: "04",
    title: "Cuidado y resultados",
    desc: "Piel pareja, duradera y consejos para mantenerla impecable.",
  },
];

// ---- Por qué De-piel (features) ----
export const features = [
  {
    icon: "male",
    title: "Para él y para ella",
    desc: "Un espacio íntimo y discreto, pensado para cada persona.",
  },
  {
    icon: "drop",
    title: "Cera italiana premium",
    desc: "Alta tecnología formulada para todo tipo de vello.",
  },
  {
    icon: "sparkle",
    title: "Eficacia real",
    desc: "Menos dolor, máxima pulcritud y resultados duraderos.",
  },
  {
    icon: "shield",
    title: "Privacidad total",
    desc: "Box individual y atención reservada de principio a fin.",
  },
  {
    icon: "badge",
    title: "Manos profesionales",
    desc: "Técnica experta en todo tipo de piel y vello.",
  },
  {
    icon: "clock",
    title: "Reserva fácil",
    desc: "Agenda por WhatsApp en segundos, sin esperas.",
  },
];

// ---- Promos de apertura (reales) ----
export type Promo = {
  tag: string;
  title: string;
  desc: string;
  note: string;
  highlight: boolean;
};

export const promos: Promo[] = [
  {
    tag: "Preapertura",
    title: "30% OFF en tu primera sesión",
    desc: "Estrena depi-él con un precio especial de lanzamiento.",
    note: "Cupos limitados",
    highlight: true,
  },
  {
    tag: "Beneficio adicional",
    title: "30% en tus próximas 2 sesiones",
    desc: "Si te atiendes durante nuestra primera semana, desde el miércoles 24 de junio.",
    note: "Solo primera semana",
    highlight: false,
  },
  {
    tag: "Asegura tu cupo",
    title: "Agenda tu hora hoy",
    desc: "Las horas de apertura son limitadas. Reserva por WhatsApp y quédate con la tuya.",
    note: "Apertura miércoles 24 de junio",
    highlight: false,
  },
];

// ---- FAQ ----
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "¿Cuál es el horario de atención?",
    a: "Atendemos de 9:00 a 18:00 hrs. en Edificio Caracol, Oficina 23, Talca. Agenda tu hora por WhatsApp y te confirmamos al instante.",
  },
  {
    q: "¿Atienden a hombres y mujeres?",
    a: "Sí. De-piel es un estudio de depilación para él y para ella, con boxes privados y atención discreta de principio a fin.",
  },
  {
    q: "¿Qué es la cera italiana?",
    a: "Es una cera de alta tecnología que se adhiere mejor al vello y menos a la piel: menos dolor y un resultado más prolijo y duradero, en todo tipo de piel.",
  },
  {
    q: "¿Cómo agendo mi hora?",
    a: "Directo por WhatsApp. Nos dices la zona y el horario que prefieres y te confirmamos al instante.",
  },
  {
    q: "¿Cuánto debe medir el vello?",
    a: "Lo ideal es entre 3 y 5 mm (unas 2 semanas sin rasurar) para que la cera tome bien el vello.",
  },
];
