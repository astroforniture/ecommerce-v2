/** Contatti e dati aziendali recuperati dal sito live. Incoerenze copy segnalate come MISSING/NOTE. */
export const SITE = {
  brand: "Astro Legatoria",
  legalName: "Astro Forniture di Borella Mario",
  tagline: "Specialisti nella rilegatura artigianale",
  vat: "02383560204",
  email: "info@astro-forniture.it",
  whatsapp: "393482430910",
  whatsappDisplay: "+39 348 2430910",
  lab: {
    label: "Laboratorio e Punto Vendita",
    address: "Str. Cisa 7",
    city: "46047 Porto Mantovano (MN)",
    phone: "0376 399311",
    phoneHref: "tel:0376399311",
  },
  shop: {
    label: "Punto Vendita gestione grafica",
    address: "Largo Pradella 2",
    city: "46100 Mantova (MN)",
    phone: "0376 329959",
    phoneHref: "tel:0376329959",
  },
  hours: [
    { days: "Lunedì – Venerdì", time: "8:00 – 18:00" },
    { days: "Sabato", time: "9:00 – 13:00" },
    { days: "Domenica", time: "Chiuso" },
  ],
  mapsUrl:
    "https://www.google.com/maps/place/Astro+Forniture+-+BUFFETTI/@45.185935,10.7862021,17z",
  /** NOTE: live home dice "40+", footer contatti "dal 1985", chi-siamo "dal 2013". */
  foundedNote: "MISSING: allineare anni di esperienza (2013 / 1985 / 40+)",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/configura", label: "Calcola prezzo tesi" },
  { href: "/chi-siamo", label: "Chi Siamo" },
  { href: "/contatti", label: "Contatti" },
] as const;

export const SECONDARY_NAV = [
  { href: "/rilegatura-notarile", label: "Rilegatura notarile" },
  { href: "/restauro", label: "Restauro" },
  { href: "/grafiche-speciali", label: "Grafiche speciali" },
] as const;
