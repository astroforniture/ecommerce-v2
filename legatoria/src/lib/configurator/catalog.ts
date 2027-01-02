/** Opzioni e prezzi recuperati SOLO dal configuratore live (2026-12-05). Non inventare. */

export type CoverId = "rigida" | "cartoncino";
export type MaterialId = "ecopelle" | "similpelle" | "mezza-tela";
export type IncisionId = "oro" | "argento" | "nessuna";
export type PaperId =
  | "uso-mano-80-fronte"
  | "uso-mano-80-fr"
  | "bianco-100-fronte"
  | "bianco-100-fr";
export type BindingId = "filo-refe" | "brossura";

export const COVERS = [
  {
    id: "rigida" as const,
    label: "Copertina Rigida",
    price: 15,
    description: "Resistente e professionale",
    image: "/images/copertina-rigida.jpg",
  },
  {
    id: "cartoncino" as const,
    label: "Cartoncino",
    price: 8,
    description: "Economica e versatile",
    image: "/images/copertina-cartoncino.jpg",
  },
];

export const MATERIALS = [
  {
    id: "ecopelle" as const,
    label: "Ecopelle",
    price: 10,
    description: "Elegante e sostenibile",
  },
  {
    id: "similpelle" as const,
    label: "Similpelle",
    price: 10,
    description: "Materiale plastico liscio lucido",
  },
  {
    id: "mezza-tela" as const,
    label: "½ Tela",
    price: 10,
    description: "Dorso in tela tradizionale",
  },
];

export const CARTONCINO_COLORS = [
  { id: "cartoncino-bianco", label: "Cartoncino Bianco", image: "/images/cartoncino-bianco.jpg" },
  { id: "cartoncino-blu", label: "Cartoncino Blu", image: "/images/cartoncino-blu.jpg" },
  { id: "cartoncino-rosso", label: "Cartoncino Rosso", image: "/images/cartoncino-rosso.jpg" },
  { id: "cartoncino-verde", label: "Cartoncino Verde", image: "/images/cartoncino-verde.jpg" },
  {
    id: "cartoncino-perlato-bianco",
    label: "Cartoncino Perlato Bianco",
    image: "/images/cartoncino-perlato-bianco.jpg",
  },
  {
    id: "cartoncino-perlato-oro",
    label: "Cartoncino Perlato Oro",
    image: "/images/cartoncino-perlato-oro.jpg",
  },
  {
    id: "cartoncino-perlato-argento",
    label: "Cartoncino Perlato Argento",
    image: "/images/cartoncino-perlato-argento.jpg",
  },
];

export const ECOPELLE_COLORS = [
  { id: "rosso", label: "Rosso", image: "/images/ecopelle-rosso.jpg" },
  { id: "blu", label: "Blu", image: "/images/ecopelle-blu.jpg" },
  { id: "nero", label: "Nero", image: "/images/ecopelle-nero.jpg" },
  { id: "marrone", label: "Marrone", image: "/images/ecopelle-marrone.jpg" },
  { id: "bordeaux", label: "Bordeaux", image: "/images/ecopelle-bordeaux.jpg" },
  { id: "bianco", label: "Bianco", image: "/images/ecopelle-bianco.jpg" },
];

export const SIMILPELLE_COLORS = [
  { id: "nero", label: "Nero", image: "/images/similpelle-nero.jpg" },
  { id: "rosso", label: "Rosso", image: "/images/similpelle-rosso.jpg" },
  { id: "blu", label: "Blu", image: "/images/similpelle-blu.jpg" },
  { id: "verde", label: "Verde", image: "/images/similpelle-verde.jpg" },
  { id: "blu-venato", label: "Blu Venato", image: "/images/similpelle-blu-venato.jpg" },
  {
    id: "rosso-maculato",
    label: "Rosso Maculato",
    image: "/images/similpelle-rosso-maculato.jpg",
  },
  {
    id: "blu-maculato",
    label: "Blu Maculato",
    image: "/images/similpelle-blu-maculato.jpg",
  },
  { id: "bianco", label: "Bianco", image: "/images/similpelle-bianco.jpg" },
];

export const TELA_COLORS = [
  { id: "bianca", label: "Tela Bianca", image: "/images/tela-bianca.jpg" },
  { id: "blu", label: "Tela Blu", image: "/images/tela-blu.jpg" },
  { id: "rossa", label: "Tela Rossa", image: "/images/tela-rossa.jpg" },
  { id: "nera", label: "Tela Nera", image: "/images/tela-nera.jpg" },
  { id: "canapa", label: "Canapa Chiara", image: "/images/tela-canapa.jpg" },
];

export const INCISIONS = [
  {
    id: "oro" as const,
    label: "Incisione Oro",
    price: 0,
    description: "Elegante scritta in oro sul dorso",
  },
  {
    id: "argento" as const,
    label: "Incisione Argento",
    price: 0,
    description: "Raffinata scritta in argento sul dorso",
  },
  {
    id: "nessuna" as const,
    label: "Senza incisione",
    price: 0,
    description: "Nessuna incisione sul dorso",
  },
];

export const PAPERS = [
  {
    id: "uso-mano-80-fronte" as const,
    label: "Carta uso mano 80g (solo fronte)",
    pricePerFace: 0.2,
    description: "Standard per documenti",
  },
  {
    id: "uso-mano-80-fr" as const,
    label: "Carta uso mano 80g (F/R)",
    pricePerFace: 0.15,
    description: "Fronte e retro",
  },
  {
    id: "bianco-100-fronte" as const,
    label: "Bianco 100g (solo fronte)",
    pricePerFace: 0.25,
    description: "Qualità superiore",
  },
  {
    id: "bianco-100-fr" as const,
    label: "Bianca 100g (F/R)",
    pricePerFace: 0.2,
    description: "Fronte e retro",
  },
];

export const BINDINGS = [
  {
    id: "filo-refe" as const,
    label: "Cucitura filo refe",
    price: 25,
    description: "Artigianale e duratura",
  },
  {
    id: "brossura" as const,
    label: "Brossura incollata",
    price: 0,
    description: "Veloce ed economica",
  },
];

export const SHIPPING_FIXED = 7;
export const FACES_DEFAULT = 50;
export const FACES_MIN = 10;
export const FACES_MAX = 500;
export const COPIES_MAX = 100;

/** MISSING sul live: formato carta, ritiro vs spedizione, urgenza, testo incisione, B/N vs colore. */
export const MISSING_OPTIONS = [
  "Formato carta (A4/A5)",
  "Pagine B/N vs colore separate",
  "Scelta ritiro Mantova vs spedizione nel configuratore",
  "Supplementi urgenza 24/48h",
  "Testo personalizzazione dorso/frontespizio",
  "Anteprima 3D copertina",
] as const;
