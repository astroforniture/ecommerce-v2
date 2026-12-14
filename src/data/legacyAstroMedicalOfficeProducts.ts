import type { OfficeProduct, QuantityPriceTier } from '../types/officeProduct'
import type { MedicalProduct } from './medicalProducts'
import { getAllMedicalProducts } from './medicalProducts'
import { LINEA_ASTRO_MEDICAL_CATEGORY } from './iHealthAstroMedicalProducts'
import { gimaOfficeProductIdFromImageUrl } from '../lib/gimaImageStem'

/** Prefisso legacy PDP / carrello quando manca URL Gima. */
export const LEGACY_ASTRO_MEDICAL_OFFICE_ID_PREFIX = 'AF-AMED-'

let legacyAstroMedicalGimaIdSet: ReadonlySet<string> | null = null

export function legacyAstroMedicalCanonicalId(key: string): string {
  const k = String(key ?? '').trim()
  if (!k.startsWith(LEGACY_ASTRO_MEDICAL_OFFICE_ID_PREFIX)) return k
  const sku = k.slice(LEGACY_ASTRO_MEDICAL_OFFICE_ID_PREFIX.length)
  const m = getAllMedicalProducts().find((x) => x.sku === sku)
  if (!m) return k
  if (m.gimaSku?.trim()) return `gima-${m.gimaSku.trim()}`
  return gimaOfficeProductIdFromImageUrl(m.imageUrl) ?? k
}

export function isLegacyAstroMedicalOfficeProductId(id: string): boolean {
  const s = String(id ?? '').trim()
  if (!s.startsWith('gima-')) return false
  legacyAstroMedicalGimaIdSet ??= new Set(
    buildLegacyAstroMedicalOfficeProducts().map((p) => p.id),
  )
  return legacyAstroMedicalGimaIdSet.has(s)
}

function officeDescription(m: MedicalProduct): string {
  const path = m.categoryPath.join(' › ')
  const base = (m.fullDescription ?? m.name).trim()
  return `${base}\n\nLinea: ${path}. Prezzo unitario imponibile IVA esclusa.`
}

type GimaCatalogOverride = {
  gimaSku: string
  /** Se assente, mantiene il nome già presente sul prodotto. */
  name?: string
  /** Se assente, mantiene il prezzo già presente sul prodotto. */
  price?: number
  packLabel?: string
  features?: Record<string, string>
  imageUrl?: string
  galleryUrls?: string[]
  /** Se assente, mantiene la descrizione già presente sul prodotto. */
  description?: string
  /** Path Download GIMA: `https://www.gimaitaly.com/Download/{id}/{sku}` */
  downloadId: string
  /**
   * Se assente, non tocca gli scaglioni già presenti.
   * Array vuoto = prezzo fisso (niente tabella scaglioni).
   */
  quantityPriceTiers?: QuantityPriceTier[]
  /** Mostra la tabella listino quantità anche con un solo scaglione (prezzo base). */
  showQuantityDiscountTable?: boolean
  minOrderQuantity?: number
  orderQuantityStep?: number
  /** Aliquota IVA (es. 5 o 0.05). Se assente, lascia il default prodotto/catalogo. */
  vatRate?: number
}

const GIMA_CATALOG_OVERRIDES: readonly GimaCatalogOverride[] = [
  {
    gimaSku: '33371',
    name: 'ELETTRODI PE-FOAM MONOUSO 48-50 mm - Conf. 50 pz.',
    price: 6.7,
    packLabel: '50 pz',
    features: { Diametro: '48-50 mm' },
    description:
      'Elettrodi PE-Foam monouso diametro 48-50 mm, confezione da 50 pezzi. Codice GIMA 33371. ' +
      'Prezzo fisso per confezione da 50 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158480',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '33314',
    name: 'ELETTRODI MONOUSO FOAM 36-40 mm - Conf. 100 pz.',
    price: 11,
    packLabel: '100 pz',
    features: { Diametro: '36-40 mm', Tipo: 'Elettrodi foam monouso' },
    imageUrl: '/images/gima-33314-100pz.png',
    galleryUrls: [
      '/images/gima-33314-100pz.png',
      'https://www.gimaitaly.com/images/prodotti/medium/33314_a.jpg',
    ],
    description:
      'Elettrodi monouso foam diametro 36-40 mm, confezione da 100 pezzi. Codice GIMA 33314. ' +
      'Prezzo 11,00 € per confezione da 100 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Elettrodi.',
    downloadId: '158480',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 11 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '33344',
    name: 'ELETTRODI FOAM MONOUSO 48-50mm - gel - Conf. 50 pz.',
    price: 7.15,
    packLabel: '50 pz',
    features: { Diametro: '48-50 mm', Gel: 'Sì' },
    description:
      'Elettrodi foam monouso diametro 48-50 mm con gel, confezione da 50 pezzi. Codice GIMA 33344. ' +
      'Prezzo riferito alla confezione da 50 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158480',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 7.15 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32950',
    name: 'Carta termica ECG 215x25 mmxm - rotolo griglia arancio - Conf. 5pz',
    price: 30,
    packLabel: '5 pz',
    features: { Formato: '215x25 mmxm', Griglia: 'Arancio', Tipo: 'Rotolo ECG' },
    description:
      'Carta termica ECG 215x25 mmxm, rotolo con griglia arancio, confezione da 5 pezzi. Codice GIMA 32950. ' +
      'Prezzo riferito alla confezione da 5 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158717',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 30 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32969',
    name: 'Carta termica ECG 80x20 mmxm - rotolo griglia arancio - Conf. 10pz',
    price: 25,
    packLabel: '10 pz',
    features: { Formato: '80x20 mmxm', Griglia: 'Arancio', Tipo: 'Rotolo ECG' },
    description:
      'Carta termica ECG 80x20 mmxm, rotolo con griglia arancio, confezione da 10 pezzi. Codice GIMA 32969. ' +
      'Prezzo riferito alla confezione da 10 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158717',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 25 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32967',
    name: 'Carta termica ECG 210x30 mmxm - rotolo griglia arancio - Conf. 5pz',
    price: 29,
    packLabel: '5 pz',
    features: { Formato: '210x30 mmxm', Griglia: 'Arancio', Tipo: 'Rotolo ECG' },
    // 32967.jpg non e' pubblicato su GIMA: asset ufficiale famiglia griglia arancio 210 mm (33021).
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33021.jpg',
    description:
      'Carta termica ECG 210x30 mmxm, rotolo con griglia arancio, confezione da 5 pezzi. Codice GIMA 32967. ' +
      'Prezzo riferito alla confezione da 5 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158717',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 29 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32970',
    name: 'Carta termica ECG 110x20 mmxm - rotolo griglia arancio - Conf. 10pz',
    price: 30,
    packLabel: '10 pz',
    features: { Formato: '110x20 mmxm', Griglia: 'Arancio', Tipo: 'Rotolo ECG' },
    description:
      'Carta termica ECG 110x20 mmxm, rotolo con griglia arancio, confezione da 10 pezzi. Codice GIMA 32970. ' +
      'Prezzo riferito alla confezione da 10 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158717',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 30 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '33021',
    name: 'Carta termica ECG 210x20 mmxm - rotolo griglia arancio - Conf. 5pz',
    price: 30,
    packLabel: '5 pz',
    features: { Formato: '210x20 mmxm', Griglia: 'Arancio', Tipo: 'Rotolo ECG' },
    description:
      'Carta termica ECG 210x20 mmxm, rotolo con griglia arancio, confezione da 5 pezzi. Codice GIMA 33021. ' +
      'Prezzo riferito alla confezione da 5 pz, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Consumabili. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158858',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 30 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32560',
    name: 'FONENDO "TRAD" - lira nera',
    price: 4.2,
    features: { Modello: 'TRAD', Lira: 'Nera', Tipo: 'Fonendoscopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32555_57-64_b.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32560.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32555_57-64_a.jpg',
    ],
    description:
      'Fonendoscopio TRAD con lira nera. Codice GIMA 32560. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158328',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 4.2 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '49511',
    name: 'DUOFONO YTON - lira blu scuro',
    price: 15,
    features: { Modello: 'YTON', Lira: 'Blu scuro', Tipo: 'Duofono' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/49511.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/49511_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/49511_c.jpg',
    ],
    description:
      'Duofono YTON con lira blu scuro. Codice GIMA 49511. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158313',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 15 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32570',
    name: 'FONENDO "WAN" - lira blu',
    price: 14,
    features: { Modello: 'WAN', Lira: 'Blu', Tipo: 'Fonendoscopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32570.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32570_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32569-72_b.jpg',
    ],
    description:
      'Fonendoscopio WAN con lira blu. Codice GIMA 32570. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158313',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 14 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '49501',
    name: 'FONENDOSCOPIO YTON - lira blu scuro',
    price: 13,
    features: { Modello: 'YTON', Lira: 'Blu scuro', Tipo: 'Fonendoscopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/49501.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/49501_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/49501_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/49501_b.jpg',
    ],
    description:
      'Fonendoscopio YTON con lira blu scuro. Codice GIMA 49501. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158313',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 13 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32524',
    name: 'STETOSCOPIO LINUX - lira nera',
    price: 17,
    features: { Modello: 'LINUX', Lira: 'Nera', Tipo: 'Stetoscopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32524.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32524_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32524_a.jpg',
    ],
    description:
      'Stetoscopio LINUX con lira nera. Codice GIMA 32524. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158539',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 17 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32526',
    name: 'FONENDO REGALITE DELUXE',
    price: 55,
    features: { Modello: 'REGALITE DELUXE', Tipo: 'Fonendoscopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32526.jpg',
    description:
      'Fonendoscopio REGALITE DELUXE. Codice GIMA 32526. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158232',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '32550',
    name: 'DUOFONO "CLASSIC CARDIOLOGICO" - lira blu',
    price: 30,
    features: { Modello: 'CLASSIC CARDIOLOGICO', Lira: 'Blu', Tipo: 'Duofono' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32550.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/32550_a.jpg'],
    description:
      'Duofono CLASSIC CARDIOLOGICO con lira blu. Codice GIMA 32550. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158232',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 30 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32580',
    name: 'DUOFONO "JOTARAP" - lira nera',
    price: 14,
    features: { Modello: 'JOTARAP', Lira: 'Nera', Tipo: 'Duofono' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32580.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32580_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32580_b.jpg',
    ],
    description:
      'Duofono JOTARAP con lira nera. Codice GIMA 32580. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti. Prezzo unitario imponibile IVA esclusa.',
    downloadId: '158539',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 14 }],
    showQuantityDiscountTable: true,
  },
  // ── Cavi ECG ───────────────────────────────────────────────────────────────
  {
    gimaSku: '33319',
    name: 'CAVO ECG VETERINARIA 5 derivazioni per 33305/6',
    price: 120,
    features: { Derivazioni: '5', Compatibilità: 'ECG GIMA 33305 / 33306', Tipo: 'Cavo ECG veterinaria' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33319.jpg',
    description:
      'Cavo ECG veterinaria 5 derivazioni, compatibile con elettrocardiografo GIMA 33305/33306. ' +
      'Codice GIMA 33319. Prezzo 120,00 € imponibile IVA esclusa.\n\n' +
      'Linea: Elettromedicali.',
    downloadId: '',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 120 }],
  },
  // ── Sfigmomanometri e misuratori di pressione ──────────────────────────────
  {
    gimaSku: '32725',
    name: 'SFIGMO LONDON nero - aneroide',
    price: 20,
    features: { Modello: 'LONDON', Colore: 'Nero', Tipo: 'Sfigmomanometro aneroide' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32725.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32725_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32725_c.jpg',
    ],
    description:
      'Sfigmomanometro aneroide LONDON nero. Codice GIMA 32725. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158385',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 20 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32690',
    name: 'SFIGMO PALMARE KOBE',
    price: 19,
    features: { Modello: 'KOBE', Tipo: 'Sfigmomanometro palmare' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32690.jpg',
    description:
      'Sfigmomanometro palmare KOBE. Codice GIMA 32690. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158420',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 19 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32921',
    name: 'MISURATORE DI PRESSIONE AUTOMATICO GIMA SMART',
    price: 25,
    features: { Modello: 'GIMA SMART', Tipo: 'Misuratore automatico' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32921.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32921_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32921_a.jpg',
    ],
    description:
      'Misuratore di pressione automatico GIMA SMART. Codice GIMA 32921. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158864',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 25 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '32714',
    name: 'SFIGMO MINOR-2 - bracciale a velcro',
    price: 35,
    features: { Modello: 'MINOR-2', Tipo: 'Sfigmomanometro aneroide', Bracciale: 'Velcro' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32714.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32714_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32714_b.jpg',
    ],
    description:
      'Sfigmomanometro MINOR-2 con bracciale a velcro. Codice GIMA 32714. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158835',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 35 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '49898',
    name: 'MISURATORE DI PRESSIONE DIGITALE OMRON M2+ HEM-7188-LE',
    price: 40,
    features: { Marca: 'OMRON', Modello: 'M2+ HEM-7188-LE', Tipo: 'Misuratore digitale' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/49898.jpeg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/49898_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/49898_b.jpg',
    ],
    description:
      'Misuratore di pressione digitale OMRON M2+ HEM-7188-LE. Codice GIMA 49898. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '49907',
    name: 'MISURATORE DI PRESSIONE DIGITALE OMRON M3 COMFORT AFIB HEM-7196-FLE',
    price: 60,
    features: { Marca: 'OMRON', Modello: 'M3 COMFORT AFIB HEM-7196-FLE', Tipo: 'Misuratore digitale' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/49907.jpeg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/49907_a.jpg'],
    description:
      'Misuratore di pressione digitale OMRON M3 COMFORT AFIB HEM-7196-FLE. Codice GIMA 49907. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '49880',
    name: 'MISURATORE DI PRESSIONE AUTOMATICO EASYCHECK GIMA',
    price: 20,
    features: { Modello: 'EASYCHECK', Tipo: 'Misuratore automatico' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/49880.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/49880_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/49880_a.jpg',
    ],
    description:
      'Misuratore di pressione automatico EASYCHECK GIMA. Codice GIMA 49880. Prezzo unitario imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158864',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 20 }],
    showQuantityDiscountTable: true,
  },
  // ── ECG ────────────────────────────────────────────────────────────────────
  {
    gimaSku: '33221',
    name: 'ECG CONTEC 300G - 3 canali con display',
    price: 400,
    features: { Marca: 'CONTEC', Modello: '300G', Canali: '3', Tipo: 'ECG' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33221.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/33221_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/33221_c.jpg',
    ],
    description:
      'Elettrocardiografo CONTEC 300G a 3 canali con display. Codice GIMA 33221. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158778',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '33224',
    name: 'ECG CONTEC 1200G - 12 canali con display',
    price: 740,
    features: { Marca: 'CONTEC', Modello: '1200G', Canali: '12', Tipo: 'ECG' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33224.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/33224_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/33224_b.jpg',
    ],
    description:
      'Elettrocardiografo CONTEC 1200G a 12 canali con display. Codice GIMA 33224. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158477',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '33222',
    name: 'ECG CONTEC 600G - 3/6 canali con display',
    price: 599,
    features: { Marca: 'CONTEC', Modello: '600G', Canali: '3/6', Tipo: 'ECG' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33222.jpeg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/33222_a.jpg'],
    description:
      'Elettrocardiografo CONTEC 600G a 3/6 canali con display. Codice GIMA 33222. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158778',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '54205',
    name: 'CARDIOLINE ECG200L FULL (Glasgow + EasyApp) - schermo a colori touch da 7',
    price: 1600,
    features: {
      Marca: 'CARDIOLINE',
      Modello: 'ECG200L FULL',
      Display: 'Touch 7" a colori',
      Tipo: 'ECG',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/54205.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/54205_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/54205_c.jpg',
    ],
    description:
      'Cardioline ECG200L FULL (Glasgow + EasyApp) con schermo a colori touch da 7". Codice GIMA 54205. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158331',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '54231',
    name: 'NEO ECG T180 TABLET ECG con stampante',
    price: 1500,
    features: { Modello: 'NEO ECG T180', Tipo: 'Tablet ECG', Stampante: 'Integrata' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/54231.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/54231_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/54231_c.jpg',
    ],
    description:
      'NEO ECG T180 tablet ECG con stampante. Codice GIMA 54231. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158565',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '33236',
    name: 'MONITOR ECG TASCABILE PCECG-500',
    price: 700,
    features: { Modello: 'PCECG-500', Tipo: 'Monitor ECG tascabile' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/33236_b.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/33236_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/33236.jpg',
    ],
    description:
      'Monitor ECG tascabile PCECG-500. Codice GIMA 33236. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158508',
    quantityPriceTiers: [],
  },
  // ── Colposcopi ─────────────────────────────────────────────────────────────
  {
    gimaSku: '29613',
    name: 'COLPOSCOPIO ALLTION A LED - 3,75X, 7X, 15X > 28.000 Lux',
    price: 2100,
    features: {
      Marca: 'ALLTION',
      Illuminazione: 'LED > 28.000 Lux',
      Ingrandimenti: '3,75X / 7X / 15X',
      Tipo: 'Colposcopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/29613.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/29613_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29613_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29613_d.jpg',
    ],
    description:
      'Colposcopio ALLTION a LED con ingrandimenti 3,75X, 7X, 15X e illuminazione > 28.000 Lux. Codice GIMA 29613. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Strumenti.',
    downloadId: '158543',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '29600',
    name: 'COLPOSCOPIO GIMA COLPY',
    price: 2800,
    features: { Marca: 'GIMA', Modello: 'COLPY', Tipo: 'Colposcopio' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/29600.jpg',
    description:
      'Colposcopio GIMA COLPY. Codice GIMA 29600. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Strumenti.',
    downloadId: '158543',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '29612',
    name: 'COLPOSCOPIO ALLTION A LED - 9X',
    price: 1900,
    features: {
      Marca: 'ALLTION',
      Illuminazione: 'LED',
      Ingrandimento: '9X',
      Tipo: 'Colposcopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/29612.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/29612_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29612_c.jpg',
    ],
    description:
      'Colposcopio ALLTION a LED con ingrandimento 9X. Codice GIMA 29612. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Strumenti.',
    downloadId: '158543',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '29620',
    name: 'VIDEOCOLPOSCOPIO A LED COLPRO',
    price: 2600,
    features: {
      Marca: 'COLPRO',
      Illuminazione: 'LED',
      Tipo: 'Videocolposcopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/29620.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/29620_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29620_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29620_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/29620_d.jpg',
    ],
    description:
      'Videocolposcopio a LED COLPRO. Codice GIMA 29620. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Strumenti.',
    downloadId: '158543',
    quantityPriceTiers: [],
  },
  // ── Lettini / poltrone ginecologiche ───────────────────────────────────────
  {
    gimaSku: '27507',
    name: 'LETTINO GINECOLOGICO ALTEZZA VAR. - blu',
    price: 1300,
    features: {
      Colore: 'Blu',
      Altezza: 'Variabile',
      Tipo: 'Lettino ginecologico',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27507.jpg',
    description:
      'Lettino ginecologico ad altezza variabile, colore blu. Codice GIMA 27507. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Arredo.',
    downloadId: '158608',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '27506',
    name: 'LETTINO GINECOLOGICO ALTEZZA VAR. - verde',
    price: 1300,
    features: {
      Colore: 'Verde',
      Altezza: 'Variabile',
      Tipo: 'Lettino ginecologico',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27506.jpg',
    description:
      'Lettino ginecologico ad altezza variabile, colore verde. Codice GIMA 27506. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Arredo.',
    downloadId: '158608',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '27520',
    name: 'POLTRONA GINECOLOGICA GYNEX - colore a richiesta',
    price: 3000,
    features: {
      Modello: 'GYNEX',
      Colore: 'A richiesta',
      Tipo: 'Poltrona ginecologica',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27520.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/27520-26_a.jpg'],
    description:
      'Poltrona ginecologica GYNEX, colore a richiesta. Codice GIMA 27520. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Arredo.',
    downloadId: '158499',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '27496',
    name: 'LETTO GINECOLOGICO AD ALTEZZA VARIABILE - altri colori',
    price: 1700,
    features: {
      Colore: 'Altri colori',
      Altezza: 'Variabile',
      Tipo: 'Letto ginecologico',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27496.jpg',
    description:
      'Letto ginecologico ad altezza variabile, altri colori. Codice GIMA 27496. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Ginecologia › Arredo.',
    downloadId: '158608',
    quantityPriceTiers: [],
  },
  // ── Defibrillatore / Holter ────────────────────────────────────────────────
  {
    gimaSku: '35340',
    name: 'DEFIBRILLATORE iPad CU-SP1 AED - GB,FR,IT,ES,DE,PL,US, JP, KR, Arabo',
    price: 900,
    features: {
      Modello: 'iPad CU-SP1 AED',
      Tipo: 'Defibrillatore',
      Lingue: 'GB, FR, IT, ES, DE, PL, US, JP, KR, Arabo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/35340.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/35340_b.jpg'],
    description:
      'Defibrillatore iPad CU-SP1 AED multilingua (GB, FR, IT, ES, DE, PL, US, JP, KR, Arabo). Codice GIMA 35340. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Emergenza e pronto soccorso › Pronto soccorso.',
    downloadId: '158667',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '35130',
    name: 'HOLTER ECG + SOFTWARE',
    price: 600,
    features: { Tipo: 'Holter ECG', Incluso: 'Software' },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/35130.jpeg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/35130_a.jpg'],
    description:
      'Holter ECG con software. Codice GIMA 35130. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158729',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '54300',
    name: 'SISTEMA DI MONITORAGGIO HOLTER M12 - 12 derivazioni',
    price: 950,
    features: {
      Modello: 'Holter M12',
      Derivazioni: '12',
      Tipo: 'Sistema di monitoraggio Holter',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/54300.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/54300_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/54300_d.jpg',
    ],
    description:
      'Sistema di monitoraggio Holter M12 a 12 derivazioni. Codice GIMA 54300. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158626',
    quantityPriceTiers: [],
  },
  // ── Dermatoscopi / Criochirurgia ───────────────────────────────────────────
  {
    gimaSku: '32177',
    name: 'DERMATOSCOPIO A LED POLARIZZATI+UV+BIANCHI MIC Wi-Fi & USB con software',
    price: 700,
    features: {
      Modello: 'MIC',
      Illuminazione: 'LED polarizzati + UV + bianchi',
      Connettività: 'Wi-Fi & USB',
      Tipo: 'Dermatoscopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/32177.jpeg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/32177_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32177_e.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/32177_a.jpg',
    ],
    description:
      'Dermatoscopio a LED polarizzati + UV + bianchi MIC Wi-Fi & USB con software. Codice GIMA 32177. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158362',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '31146',
    name: 'DERMATOSCOPIO HEINE DELTA 30 - K-230.28.305',
    price: 1500,
    features: {
      Marca: 'HEINE',
      Modello: 'DELTA 30',
      Codice: 'K-230.28.305',
      Tipo: 'Dermatoscopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/31146.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/31146_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/31146_d.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/31146_a.jpg',
    ],
    description:
      'Dermatoscopio HEINE DELTA 30 (K-230.28.305). Codice GIMA 31146. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '31187',
    name: 'DERMATOSCOPIO GIMA 2000 - 10 ingrandimenti',
    price: 190,
    features: {
      Marca: 'GIMA',
      Modello: '2000',
      Ingrandimenti: '10',
      Tipo: 'Dermatoscopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/31187.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/31187_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/31187_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/31187_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/31187_d.jpg',
    ],
    description:
      'Dermatoscopio GIMA 2000 a 10 ingrandimenti. Codice GIMA 31187. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '158362',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '31158',
    name: 'DERMATOSCOPIO LED HEINE MINI 3000 - nero',
    price: 400,
    features: {
      Marca: 'HEINE',
      Modello: 'MINI 3000',
      Colore: 'Nero',
      Illuminazione: 'LED',
      Tipo: 'Dermatoscopio',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/31158.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/31158_a.jpg'],
    description:
      'Dermatoscopio LED HEINE MINI 3000, colore nero. Codice GIMA 31158. Prezzo fisso, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Strumenti.',
    downloadId: '',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '30586',
    name: 'DISPOSITIVO CRIOCHIRURGICO CRYOMEGA con cartuccia 16 g',
    price: 240,
    features: {
      Modello: 'CRYOMEGA',
      Cartuccia: '16 g',
      Tipo: 'Dispositivo criochirurgico',
    },
    imageUrl: '/images/gima/big-30586.jpg',
    galleryUrls: ['/images/gima/big-30586_a.jpg', '/images/gima/big-30586_b.jpg'],
    description:
      'Dispositivo criochirurgico CRYOMEGA con cartuccia 16 g. Codice GIMA 30586. Prezzo 240,00 € al pezzo, imponibile IVA esclusa.\n\n' +
      'Linea: Strumentario e chirurgia › Strumenti.',
    downloadId: '158707',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 240 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27416',
    name: 'LETTINO DA VISITA IN LEGNO - GIMA 27416',
    price: 740,
    features: {
      Materiale: 'Legno',
      Tipo: 'Lettino da visita',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27416.jpg',
    description:
      'Lettino da visita in legno. Codice GIMA 27416. Prezzo 740,00 € al pezzo, imponibile IVA esclusa.\n\n' +
      'Linea: Arredo e illuminazione › Lettini da visita.',
    downloadId: '158870',
    quantityPriceTiers: [],
  },
  {
    gimaSku: '27428',
    name: 'LENZUOLINO PUNTA A PUNTA 2 VELI 50m x 59 cm - Conf. 9 rotoli',
    price: 4.8,
    packLabel: 'Minimo 9 rotoli',
    features: {
      Formato: '50m x 59 cm',
      Tipo: 'Lenzuolino punta a punta 2 veli',
      Unità: 'Rotolo',
      Acquisto: 'Minimo 9 pezzi, solo multipli di 9',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27428.jpg',
    description:
      'Lenzuolino punta a punta 2 veli 50m x 59 cm. Codice GIMA 27428. Prezzo 4,80 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 9 rotoli, solo quantità multiple di 9.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 9 (45 rotoli), 10% da 10 confezioni (90 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 9,
    orderQuantityStep: 9,
    quantityPriceTiers: [
      { minQuantity: 9, unitPrice: 4.8 },
      { minQuantity: 45, unitPrice: 4.56 },
      { minQuantity: 90, unitPrice: 4.32 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27427',
    name: 'LENZUOLINO PUNTA A PUNTA 2 VELI 100m x 50 cm',
    price: 7.5,
    packLabel: 'Minimo 6 rotoli',
    features: {
      Formato: '100m x 50 cm',
      Tipo: 'Lenzuolino punta a punta 2 veli',
      Unità: 'Rotolo',
      Acquisto: 'Minimo 6 pezzi, solo multipli di 6',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27427.jpg',
    description:
      'Lenzuolino punta a punta 2 veli 100m x 50 cm. Codice GIMA 27427. Prezzo 7,50 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 6 rotoli, solo quantità multiple di 6.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 6 (30 rotoli), 10% da 10 confezioni (60 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 6,
    orderQuantityStep: 6,
    quantityPriceTiers: [
      { minQuantity: 6, unitPrice: 7.5 },
      { minQuantity: 30, unitPrice: 7.13 },
      { minQuantity: 60, unitPrice: 6.75 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27411',
    name: 'LENZUOLINO 2 VELI - 47,5m x 59 cm',
    price: 5.45,
    packLabel: 'Minimo 6 rotoli',
    features: {
      Formato: '47,5m x 59 cm',
      Tipo: 'Lenzuolino 2 veli',
      'Unità': 'Rotolo',
      'Acquisto': 'Minimo 6 pezzi, solo multipli di 6',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27412.jpg',
    description:
      'Lenzuolino 2 veli 47,5m x 59 cm. Codice GIMA 27411. Prezzo 5,45 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 6 rotoli, solo quantità multiple di 6.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 6 (30 rotoli), 10% da 10 confezioni (60 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 6,
    orderQuantityStep: 6,
    quantityPriceTiers: [
      { minQuantity: 6, unitPrice: 5.45 },
      { minQuantity: 30, unitPrice: 5.18 },
      { minQuantity: 60, unitPrice: 4.91 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27415',
    name: 'LENZUOLINO POLITENATO GOFFRATO - 50m x 60 cm',
    price: 7.15,
    packLabel: 'Minimo 6 rotoli',
    features: {
      Formato: '50m x 60 cm',
      Tipo: 'Lenzuolino politenato goffrato',
      Unità: 'Rotolo',
      Acquisto: 'Minimo 6 pezzi, solo multipli di 6',
    },
    // Asset famiglia lenzuolini GIMA (27415.jpg non pubblicato; 27413 e' l'immagine ufficiale condivisa).
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27413.jpg',
    description:
      'Lenzuolino politenato goffrato 50m x 60 cm. Codice GIMA 27415. Prezzo 7,15 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 6 rotoli, solo quantità multiple di 6.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 6 (30 rotoli), 10% da 10 confezioni (60 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 6,
    orderQuantityStep: 6,
    quantityPriceTiers: [
      { minQuantity: 6, unitPrice: 7.15 },
      { minQuantity: 30, unitPrice: 6.79 },
      { minQuantity: 60, unitPrice: 6.44 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27419',
    name: 'LENZUOLINO PUNTA A PUNTA 80m x 59 cm',
    price: 7.8,
    packLabel: 'Minimo 6 rotoli',
    features: {
      Formato: '80m x 59 cm',
      Tipo: 'Lenzuolino punta a punta',
      Unità: 'Rotolo',
      Acquisto: 'Minimo 6 pezzi, solo multipli di 6',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27419.jpg',
    description:
      'Lenzuolino punta a punta 80m x 59 cm. Codice GIMA 27419. Prezzo 7,80 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 6 rotoli, solo quantità multiple di 6.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 6 (30 rotoli), 10% da 10 confezioni (60 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 6,
    orderQuantityStep: 6,
    quantityPriceTiers: [
      { minQuantity: 6, unitPrice: 7.8 },
      { minQuantity: 30, unitPrice: 7.41 },
      { minQuantity: 60, unitPrice: 7.02 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '27410',
    name: 'LENZUOLINO MONOVELO GOFFRATO 95m x 50cm',
    price: 6.7,
    packLabel: 'Minimo 6 rotoli',
    features: {
      Formato: '95m x 50 cm',
      Tipo: 'Lenzuolino monovelo goffrato',
      Unità: 'Rotolo',
      Acquisto: 'Minimo 6 pezzi, solo multipli di 6',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27412.jpg',
    description:
      'Lenzuolino monovelo goffrato 95m x 50 cm. Codice GIMA 27410. Prezzo 6,70 € al rotolo, imponibile IVA esclusa. ' +
      'Acquisto minimo 6 rotoli, solo quantità multiple di 6.\n\n' +
      'Sconto quantità: 5% da 5 confezioni da 6 (30 rotoli), 10% da 10 confezioni (60 rotoli).\n\n' +
      'Linea: Farmacia e cura › Lenzuolini medici / Monouso.',
    downloadId: '158870',
    minOrderQuantity: 6,
    orderQuantityStep: 6,
    quantityPriceTiers: [
      { minQuantity: 6, unitPrice: 6.7 },
      { minQuantity: 30, unitPrice: 6.37 },
      { minQuantity: 60, unitPrice: 6.03 },
    ],
    showQuantityDiscountTable: true,
  },
  // ── Aggiornamenti listino Astro Medical (prezzi, gallerie, scaglioni, IVA) ──
  {
    gimaSku: '41701',
    name: 'TIRALATTE ELETTRICO',
    price: 45,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/41701_a.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/41701_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/41701_b.jpg',
    ],
    description:
      'Tiralatte elettrico. Codice GIMA 41701. Prezzo 45,00 € imponibile IVA esclusa.',
    downloadId: '158429',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 45 }],
  },
  {
    gimaSku: '41700',
    name: 'TIRALATTE MANUALE',
    price: 15,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/41700_a.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/41700_b.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/41700_d.jpg',
    ],
    description:
      'Tiralatte manuale. Codice GIMA 41700. Prezzo 15,00 € imponibile IVA esclusa.',
    downloadId: '158429',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 15 }],
  },
  {
    gimaSku: '28614',
    name: 'POMPA per ciambella gomma — GIMA 28614',
    price: 4.9,
    description:
      'Pompa per gonfiaggio ciambelle GIMA 28610, 28611 e 28612. Codice GIMA 28614. Prezzo 4,90 € imponibile IVA esclusa.',
    downloadId: '',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 4.9 }],
  },
  {
    gimaSku: '25880',
    name: 'TRAVELJOHN WC PORTATILE',
    price: 10,
    description:
      'WC portatile TravelJohn. Codice GIMA 25880. Prezzo 10,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10 conf., 20% da 50 conf., 25% da 100 conf.',
    downloadId: '',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 10 },
      { minQuantity: 10, unitPrice: 9 },
      { minQuantity: 50, unitPrice: 8 },
      { minQuantity: 100, unitPrice: 7.5 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '26311',
    name: 'ZOCCOLI BIANCHI - senza fori',
    price: 24,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/26311-22_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/26311-22_b.jpg'],
    description:
      'Zoccoli bianchi senza fori. Codice GIMA 26311. Prezzo 24,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10 pz, 15% da 30 pz, 20% da 60 pz.',
    downloadId: '158215',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 24 },
      { minQuantity: 10, unitPrice: 21.6 },
      { minQuantity: 30, unitPrice: 20.4 },
      { minQuantity: 60, unitPrice: 19.2 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20715',
    name: '3M AURA 1862+ MASCHERINA FFP2 IIR',
    price: 90,
    packLabel: '20 pz',
    vatRate: 5,
    description:
      'Mascherina pieghevole 3M Aura 1862+ FFP2 IIR. Confezione 20 pz. Codice GIMA 20715. ' +
      'Prezzo 90,00 € imponibile, IVA 5%.',
    downloadId: '158258',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 90 }],
  },
  {
    gimaSku: '23715',
    name: 'AGO CANNULA BD VENFLON 18G 45 mm',
    price: 35,
    packLabel: '50 pz',
    description:
      'Ago cannula BD Venflon 18G 45 mm. Confezione 50 pz. Codice GIMA 23715. ' +
      'Prezzo 35,00 € imponibile IVA esclusa.',
    downloadId: '158223',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 35 }],
  },
  {
    gimaSku: '28605',
    name: 'BORSA GHIACCIO Ø 28 cm — apertura 6 cm',
    price: 8,
    description:
      'Borsa ghiaccio Ø 28 cm, apertura 6 cm. Codice GIMA 28605. Prezzo 8,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 20% da 100 pz.',
    downloadId: '158855',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 8 },
      { minQuantity: 100, unitPrice: 6.4 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28675',
    name: 'CINTURA RISCALDANTE — GIMA 28675',
    price: 32,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28675_b.jpg',
    description:
      'Cintura riscaldante elettrica. Codice GIMA 28675. Prezzo 32,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 32 }],
  },
  {
    gimaSku: '25774',
    name: 'CONTENITORE RIFIUTI 30 litri - coperchio singolo',
    price: 10,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25774_b.jpg',
    description:
      'Contenitore rifiuti 30 litri con coperchio singolo. Codice GIMA 25774. Prezzo 10,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10 pz, 15% da 20 pz.',
    downloadId: '158408',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 10 },
      { minQuantity: 10, unitPrice: 9 },
      { minQuantity: 20, unitPrice: 8.5 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25778',
    name: 'CONTENITORE RIFIUTI 60 litri - coperchio singolo',
    price: 15,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25778_b.jpg',
    description:
      'Contenitore rifiuti 60 litri con coperchio singolo. Codice GIMA 25778. Prezzo 15,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10 pz, 15% da 20 pz.',
    downloadId: '158408',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 15 },
      { minQuantity: 10, unitPrice: 13.5 },
      { minQuantity: 20, unitPrice: 12.75 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25784',
    name: 'CONTENITORE TAGLIENTI LINEA CS - 4 litri',
    price: 129,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25784_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/25784_b.jpg'],
    description:
      'Contenitore taglienti linea CS 4 litri. Codice GIMA 25784. Prezzo 129,00 € imponibile IVA esclusa.',
    downloadId: '158408',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 129 }],
  },
  {
    gimaSku: '25780',
    name: 'CONTENITORE TAGLIENTI POCKET',
    price: 319,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25780_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/25780_b.jpg'],
    description:
      'Contenitore taglienti Pocket. Codice GIMA 25780. Prezzo 319,00 € imponibile IVA esclusa.',
    downloadId: '158635',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 319 }],
  },
  {
    gimaSku: '36620',
    name: 'DISINFETTANTE SPRAY - 400 ml',
    price: 9,
    description:
      'Disinfettante spray 400 ml. Codice GIMA 36620. Prezzo 9,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 12 pz, 20% da 48 pz, 25% da 120 pz.',
    downloadId: '158742',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 9 },
      { minQuantity: 12, unitPrice: 8.1 },
      { minQuantity: 48, unitPrice: 7.2 },
      { minQuantity: 120, unitPrice: 6.75 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28596',
    name: 'FODERA PER THERMY GEL con chiusura in velcro',
    price: 75,
    description:
      'Fodera per Thermy Gel con chiusura in velcro. Codice GIMA 28596. Prezzo 75,00 € imponibile IVA esclusa.',
    downloadId: '180367',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 75 }],
  },
  {
    gimaSku: '36635',
    name: 'GERMOXID LIQUIDO DISINFETTANTE CUTE (250 ml)',
    price: 26,
    description:
      'Germoxid liquido disinfettante cute 250 ml. Codice GIMA 36635. Prezzo 26,00 € imponibile IVA esclusa.',
    downloadId: '158630',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 26 }],
  },
  {
    gimaSku: '20700',
    name: 'GISAFE MASCHERINA TIPO IIR - azzurra',
    price: 3,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/20700_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/20700_d.jpg'],
    description:
      'Mascherina chirurgica tipo IIR Gisafe azzurra. Codice GIMA 20700. Prezzo 3,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 50 pz, 20% da 100 pz, 30% da 500 pz.',
    downloadId: '158575',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 3 },
      { minQuantity: 50, unitPrice: 2.7 },
      { minQuantity: 100, unitPrice: 2.4 },
      { minQuantity: 500, unitPrice: 2.1 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20701',
    name: 'GISAFE MASCHERINA TIPO IIR - nera - scatola',
    price: 4.5,
    vatRate: 5,
    description:
      'Mascherina tipo IIR Gisafe nera in scatola. Codice GIMA 20701. Prezzo 4,50 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 50 pz, 20% da 100 pz, 30% da 500 pz.',
    downloadId: '158575',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 4.5 },
      { minQuantity: 50, unitPrice: 4.05 },
      { minQuantity: 100, unitPrice: 3.6 },
      { minQuantity: 500, unitPrice: 3.15 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20697',
    name: 'GISAFE MASCHERINA TIPO IIR - rosa',
    price: 5,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/20697_b.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/20697_d.jpg'],
    description:
      'Mascherina tipo IIR Gisafe rosa. Codice GIMA 20697. Prezzo 5,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 50 pz, 20% da 100 pz, 30% da 500 pz.',
    downloadId: '158575',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 5 },
      { minQuantity: 50, unitPrice: 4.5 },
      { minQuantity: 100, unitPrice: 4 },
      { minQuantity: 500, unitPrice: 3.5 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20699',
    name: 'GISAFE MASCHERINA TIPO IIR - verde chiaro - scatola',
    price: 3.5,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/20699_c.jpg',
    description:
      'Mascherina tipo IIR Gisafe verde chiaro in scatola. Codice GIMA 20699. Prezzo 3,50 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 50 pz, 20% da 100 pz, 30% da 500 pz.',
    downloadId: '158575',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 3.5 },
      { minQuantity: 50, unitPrice: 3.15 },
      { minQuantity: 100, unitPrice: 2.8 },
      { minQuantity: 500, unitPrice: 2.45 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20703',
    name: 'MASCHERINA CHIRURGICA 4 VELI - verde con lacci',
    price: 70,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/20703_b.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/20703_c.jpg'],
    description:
      'Mascherina chirurgica 4 veli verde con lacci. Codice GIMA 20703. Prezzo 70,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 5, 20% da 10.',
    downloadId: '158815',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 70 },
      { minQuantity: 5, unitPrice: 63 },
      { minQuantity: 10, unitPrice: 56 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '20733',
    name: 'MASCHERINA FFP2 - bianca - Multi-lingua 1',
    price: 4,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/20733_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/20733_b.jpg'],
    description:
      'Mascherina FFP2 bianca multi-lingua 1. Codice GIMA 20733. Prezzo 4,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 50, 30% da 100, 35% da 1000.',
    downloadId: '158867',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 4 },
      { minQuantity: 50, unitPrice: 3.6 },
      { minQuantity: 100, unitPrice: 2.8 },
      { minQuantity: 1000, unitPrice: 2.6 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25636',
    name: 'MASKOP con visiera avvolgente - elastici',
    price: 32,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25636_a.jpg',
    description:
      'Maskop con visiera avvolgente, fissaggio elastici. Codice GIMA 25636. Prezzo 32,00 € imponibile, IVA 5%.',
    downloadId: '158747',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 32 }],
  },
  {
    gimaSku: '25637',
    name: 'MASKOP con visiera avvolgente - lacci',
    price: 32,
    vatRate: 5,
    description:
      'Maskop con visiera avvolgente, fissaggio con lacci. Codice GIMA 25637. Prezzo 32,00 € imponibile, IVA 5%.',
    downloadId: '158747',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 32 }],
  },
  {
    gimaSku: '36630',
    name: 'MEDICAL SOAP sapone disinfettante - 1L',
    price: 7,
    description:
      'Medical Soap sapone disinfettante 1L. Codice GIMA 36630. Prezzo 7,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 12 pz, 20% da 48 pz.',
    downloadId: '158702',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 7 },
      { minQuantity: 12, unitPrice: 6.3 },
      { minQuantity: 48, unitPrice: 5.6 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25260',
    name: 'OCCHIALI 505UP',
    price: 8.4,
    vatRate: 5,
    description:
      'Occhiali 505UP. Codice GIMA 25260. Prezzo 8,40 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 10 pz, 20% da 50 pz.',
    downloadId: '158432',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 8.4 },
      { minQuantity: 10, unitPrice: 7.56 },
      { minQuantity: 50, unitPrice: 6.72 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25660',
    name: 'OCCHIALI POLYSAFE MEDICAL',
    price: 5,
    vatRate: 5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/25660_b.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/25660_c.jpg'],
    description:
      'Occhiali Polysafe Medical. Codice GIMA 25660. Prezzo 5,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 20% da 100 pz, 30% da 500 pz.',
    downloadId: '158432',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 5 },
      { minQuantity: 100, unitPrice: 4 },
      { minQuantity: 500, unitPrice: 3.5 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25257',
    name: 'OCCHIALI X5-PRO - blu',
    price: 4,
    vatRate: 5,
    description:
      'Occhiali X5-PRO montatura blu. Codice GIMA 25257. Prezzo 4,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 10 pz, 20% da 50 pz.',
    downloadId: '158432',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 4 },
      { minQuantity: 10, unitPrice: 3.6 },
      { minQuantity: 50, unitPrice: 3.2 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '25258',
    name: 'OCCHIALI X5-PRO - neri',
    price: 70,
    vatRate: 5,
    description:
      'Occhiali X5-PRO montatura nera. Codice GIMA 25258. Prezzo 70,00 € imponibile, IVA 5%.\n\n' +
      'Sconto quantità: 10% da 5 pz, 20% da 10 pz.',
    downloadId: '158432',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 70 },
      { minQuantity: 5, unitPrice: 63 },
      { minQuantity: 10, unitPrice: 56 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28664',
    name: 'PLAID RISCALDABILE — GIMA 28664',
    price: 55,
    description:
      'Plaid riscaldabile elettrico. Codice GIMA 28664. Prezzo 55,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 55 }],
  },
  {
    gimaSku: '36565',
    name: 'POVI-IODINE 100 ANTISETTICO - 500 ml',
    price: 12,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/36565_a.jpg',
    description:
      'Povi-Iodine 100 antisettico 500 ml. Codice GIMA 36565. Prezzo 12,00 € imponibile IVA esclusa.',
    downloadId: '158658',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 12 }],
  },
  {
    gimaSku: '36633',
    name: 'SALVIETTINE DISINFETTANTI ALLA CLOREXIDINA',
    price: 6.5,
    description:
      'Salviettine disinfettanti alla clorexidina. Codice GIMA 36633. Prezzo 6,50 € imponibile IVA esclusa.',
    downloadId: '',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 6.5 }],
  },
  {
    gimaSku: '28668',
    name: 'SCALDAPIEDI con massaggio — GIMA 28668',
    price: 45,
    description:
      'Scaldapiedi elettrico con massaggio. Codice GIMA 28668. Prezzo 45,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 45 }],
  },
  {
    gimaSku: '23803',
    name: 'SIRINGA INSULINA AGO INSERITO 27G',
    price: 9,
    description:
      'Siringa insulina con ago inserito 27G. Codice GIMA 23803. Prezzo 9,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10 pz, 20% da 50 pz.',
    downloadId: '158266',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 9 },
      { minQuantity: 10, unitPrice: 8.1 },
      { minQuantity: 50, unitPrice: 7.2 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28674',
    name: 'TERMOFORO COLLO E SPALLE — GIMA 28674',
    price: 40,
    description:
      'Termoforo anatomico per collo e spalle. Codice GIMA 28674. Prezzo 40,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 40 }],
  },
  {
    gimaSku: '28671',
    name: 'TERMOFORO con copertura — GIMA 28671',
    price: 40,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28671_c.jpg',
    description:
      'Termoforo elettrico con copertura. Codice GIMA 28671. Prezzo 40,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 40 }],
  },
  {
    gimaSku: '28670',
    name: 'TERMOFORO senza copertura — GIMA 28670',
    price: 30,
    description:
      'Termoforo elettrico senza copertura. Codice GIMA 28670. Prezzo 30,00 € imponibile IVA esclusa.',
    downloadId: '158292',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 30 }],
  },
  {
    gimaSku: '28594',
    name: 'THERMY GEL CALDO-FREDDO 11×26 cm — GIMA 28594',
    price: 46,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28594_b.jpg',
    description:
      'Thermy Gel caldo-freddo 11×26 cm. Codice GIMA 28594. Prezzo 46,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 5 a 499 pz.',
    downloadId: '180367',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 46 },
      { minQuantity: 5, unitPrice: 41.4 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28593',
    name: 'THERMY GEL CALDO-FREDDO 14×18 cm — GIMA 28593',
    price: 40,
    description:
      'Thermy Gel caldo-freddo 14×18 cm. Codice GIMA 28593. Prezzo 40,00 € imponibile IVA esclusa.',
    downloadId: '180367',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 40 }],
  },
  // ── Batch elettromedicali / iHealth / aerosol ──────────────────────────────
  {
    gimaSku: '28065',
    name: 'AEROSOL MESH INDOSSABILE',
    price: 38,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28065_c.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/28065_c.jpg'],
    description:
      'Aerosol mesh indossabile. Codice GIMA 28065. Prezzo 38,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10, 20% da 50, 25% da 100.',
    downloadId: '180364',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 38 },
      { minQuantity: 10, unitPrice: 34.2 },
      { minQuantity: 50, unitPrice: 30.4 },
      { minQuantity: 100, unitPrice: 28.5 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '28073',
    name: 'AEROSOL MYNEB — a pistone — GIMA 28073',
    price: 48,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28073_d.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/28073_a.jpg'],
    description:
      'Aerosol a pistone MyNeb. Codice GIMA 28073. Prezzo 48,00 € imponibile IVA esclusa.',
    downloadId: '158811',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 48 }],
  },
  {
    gimaSku: '28123',
    name: 'AEROSOL SMART',
    price: 34.5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/28123_c.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/28123_d.jpg'],
    description:
      'Aerosol Smart. Codice GIMA 28123. Prezzo 34,50 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 10, 15% da 50, 20% da 100.',
    downloadId: '180364',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 34.5 },
      { minQuantity: 10, unitPrice: 31.05 },
      { minQuantity: 50, unitPrice: 29.33 },
      { minQuantity: 100, unitPrice: 27.6 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '24600',
    name: 'ANALIZZATORE IMMUNOLOGICO DI FLUORESCENZA',
    price: 900,
    imageUrl: '/images/gima/big-24600.jpg',
    galleryUrls: [
      '/images/gima/big-24600_a.jpg',
      '/images/gima/big-24600_b.jpg',
      '/images/gima/big-24600_c.jpg',
    ],
    description:
      'Analizzatore immunologico di fluorescenza. Codice GIMA 24600. Prezzo 900,00 € al pezzo, imponibile IVA esclusa.',
    downloadId: '158530',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 900 }],
  },
  {
    gimaSku: '24050',
    name: 'ANALIZZATORE URINA URILYZER 500 PRO con stampante',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/24050_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/24050_b.jpg'],
    downloadId: '180349',
  },
  {
    gimaSku: '23503',
    name: 'Bilancia Analisi iHealth FIT HS2S Wireless',
    price: 50,
    description:
      'Bilancia smart iHealth FIT HS2S Wireless. Codice GIMA 23503. Prezzo 50,00 € imponibile IVA esclusa.',
    downloadId: '158466',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 50 }],
  },
  {
    gimaSku: '27293',
    name: 'BILANCIA BODY FAT OMRON BF511',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/27293_a.jpg',
    downloadId: '158560',
  },
  {
    gimaSku: '34502',
    name: 'BOMBOLA OSSIGENO 2 l - riduttore UNI',
    price: 315,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34502.jpeg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/34502_a.jpg'],
    description:
      'Bombola ossigeno 2 l con riduttore UNI. Codice GIMA 34502. Prezzo 315,00 € imponibile IVA esclusa.',
    downloadId: '158772',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 315 }],
  },
  {
    gimaSku: '32010',
    name: 'CAMERA A RAGGI-X PORTATILE DIGITALE REMEX T-100',
    downloadId: '158669',
  },
  {
    gimaSku: '32000',
    name: 'CAMERA A RAGGI-X PORTATILE REMEX KA6 con collimatore',
    downloadId: '158669',
  },
  {
    gimaSku: '34589',
    name: 'CONCENTRATORE DI OSSIGENO PORTATILE SPIRIT 1l',
    price: 1400,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34589_a.jpg',
    description:
      'Concentratore ossigeno portatile Spirit 1L. Codice GIMA 34589. Prezzo 1.400,00 € imponibile IVA esclusa.',
    downloadId: '180387',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 1400 }],
  },
  {
    gimaSku: '34606',
    name: 'CONCENTRATORE DI OSSIGENO SILENT 5 litri',
    downloadId: '180387',
  },
  {
    gimaSku: '56800',
    name: 'DENSITOMETRO OSSEO AD ULTRASUONI SUNLIGHT MINIOMNI PER LA VALUTAZIONE DELL\'OSTEOPOROSI con sonda CM + software - adulti',
    downloadId: '180372',
  },
  {
    gimaSku: '33234',
    name: 'ECG CARDIONICA A 1 CANALE CON AFIB e BLUETOOTH',
    price: 150,
    description:
      'ECG Cardionica 1 canale con AFib e Bluetooth. Codice GIMA 33234. Prezzo 150,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 5% da 50, 10% da 100.',
    downloadId: '180386',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 150 },
      { minQuantity: 50, unitPrice: 142.5 },
      { minQuantity: 100, unitPrice: 135 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '23514',
    name: 'Glucometro iHealth BG5 (senza strisce)',
    downloadId: '158849',
  },
  {
    gimaSku: '23510',
    name: 'Glucometro iHealth BG5 (senza strisce)',
    downloadId: '158849',
  },
  {
    gimaSku: '35563',
    name: 'LAVASTRUMENTI TUTTNAUER con sistema di asciugatura',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/35563_a.jpg',
    downloadId: '',
  },
  {
    gimaSku: '35562',
    name: 'LAVASTRUMENTI TUTTNAUER senza sistema di asciugatura',
    downloadId: '158699',
  },
  {
    gimaSku: '28338',
    name: 'MAGNETOTERAPIA MAG 1000 - 2 canali',
    downloadId: '180366',
  },
  {
    gimaSku: '28339',
    name: 'MATERASSO TAP2000 PER MAGNETOTERAPIA',
    downloadId: '180366',
  },
  {
    gimaSku: '23495',
    name: 'Misuratore Pressione iHealth NEO BP5S (braccio)',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/23495_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/23495_b.jpg'],
    downloadId: '158277',
  },
  {
    gimaSku: '23501',
    name: 'Misuratore Pressione iHealth SENSE BP7 (polso)',
    price: 13.5,
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/23501_a.jpeg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/23501_c.jpeg',
      'https://www.gimaitaly.com/images/prodotti/medium/23501_d.jpeg',
    ],
    description:
      'Misuratore pressione da polso iHealth SENSE BP7. Codice GIMA 23501. Prezzo 13,50 € imponibile IVA esclusa.',
    downloadId: '158277',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 13.5 }],
  },
  {
    gimaSku: '23502',
    name: 'Misuratore Pressione iHealth VIEW BP7S (polso c/display)',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/23502_a.jpg',
    galleryUrls: ['https://www.gimaitaly.com/images/prodotti/medium/23502_b.jpg'],
    downloadId: '158277',
  },
  {
    gimaSku: '29585',
    name: 'MONITOR FETALE GIMA CMS800G',
    price: 750,
    description:
      'Monitor fetale Gima CMS800G. Codice GIMA 29585. Prezzo 750,00 € imponibile IVA esclusa.\n\n' +
      'Sconto quantità: 10% da 3 a 499 pz.',
    downloadId: '158538',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 750 },
      { minQuantity: 3, unitPrice: 675 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '23525',
    name: 'Pulsoximetro Wireless iHealth',
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/23525_a.jpg',
    downloadId: '158617',
  },
  {
    gimaSku: '33364',
    name: 'SET 4 ELETTRODI PERIFERICI (PINZE)',
    price: 20,
    description:
      'Set 4 elettrodi periferici (pinze). Codice GIMA 33364. Prezzo 20,00 € imponibile IVA esclusa.',
    downloadId: '158480',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 20 }],
  },
  {
    gimaSku: '23512',
    name: 'Strisce Glicemia iHealth (Conf. Large)',
    downloadId: '158849',
  },
  {
    gimaSku: '56600',
    name: 'VENTILATORE DI EMERGENZA SHANGRILA 510S',
    downloadId: '180399',
  },
  // ── Kit primo soccorso ─────────────────────────────────────────────────────
  {
    gimaSku: '34193',
    name: 'KIT GRANDE MULTIRED - valigetta',
    price: 140,
    features: {
      Tipo: 'Kit dispositivi medici',
      Formato: 'Valigetta plastica case 3',
      Dimensioni: '443×338×147 mm',
      Peso: '3,3 kg (vuota) / 8,4 kg (completa)',
      RDM: '136318',
      EAN: '8056389237720',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34193_a.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/34193_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/34193_b.jpg',
    ],
    description:
      'Kit grande Multired in valigetta plastica (case 3). Dimensioni 443×338×147 mm. ' +
      'Plastica tripolymero lucida, facile da pulire; guarnizione in neoprene antipolvere; ' +
      'staffa a muro; divisori interni; chiusura sicura con 2 ganci girevoli. ' +
      'Peso 3,3 kg (vuota) / 8,4 kg (completa). Codice GIMA 34193. RDM 136318. EAN 8056389237720.\n\n' +
      'Contenuto standard: 5 paia guanti sterili; 1 maschera di sicurezza con visiera; ' +
      '3 soluzioni fisiologiche sterili 500 ml; 2 disinfettanti Iodopovidone 10% 500 ml; ' +
      '10 garze sterili 10×10 cm; 2 garze sterili 18×40 cm; 2 bendaggi sterili 40×60 cm; ' +
      '1 conf. cotone; 2 pinzette sterili; 1 conf. benda elastica a rete; ' +
      '2 cerotti adesivi 5 m × 2,5 cm; 2 Plastosan 20 medicazioni assortite; ' +
      '1 forbice Lister 14,5 cm; 3 lacci emostatici; 2 ghiaccio istantaneo monouso; ' +
      '2 sacchetti rifiuti; 1 termometro clinico digitale; 1 sfigmomanometro con stetoscopio; ' +
      '2 bende di garza 10 cm × 3,5 m; 1 coperta isotermica oro/argento 160×210 cm; ' +
      '1 triangolo TNT 136×96×96 cm; 1 conf. 8 bustine sapone/disinfettante; ' +
      '2 bende elastiche 4 m × 6 cm; 1 benda compressiva sterile 80×100; ' +
      '1 apribocca Pinocchio; 2 gel ustioni bustine 3,5 g.\n\n' +
      'Prezzo 140,00 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 10 a 24 pezzi (126,00 €), 15% da 25 pezzi (119,00 €).\n\n' +
      'Linea: Emergenza e pronto soccorso › Pronto soccorso.',
    downloadId: '158650',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 140 },
      { minQuantity: 10, unitPrice: 126 },
      { minQuantity: 25, unitPrice: 119 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '34195',
    name: 'KIT GRANDE - cassetta plastica "1"',
    price: 80,
    features: {
      Tipo: 'Kit dispositivi medici',
      Formato: 'Cassetta plastica "1"',
      Dimensioni: '460×345×135 mm',
      Peso: '6,2 kg',
      RDM: '135086',
      EAN: '8056389237171',
      PARAF: '903630186',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34195.jpg',
    description:
      'Kit grande di primo soccorso in cassetta plastica "1". Dimensioni 460×345×135 mm, peso 6,2 kg. ' +
      'Codice GIMA 34195. RDM 135086. EAN 8056389237171. PARAF 903630186.\n\n' +
      'Contenuto standard: 2 flaconi soluzione antisettica 500 ml; 5 paia guanti protettivi sterili; ' +
      '2 scatole da 10 cerotti assortiti; 2 rotoli cerotto adesivo 2,5 cm × 5 m; 1 garza tubolare a rete; ' +
      '10 conf. compressa sterile 10×10 cm; 2 conf. compressa sterile 18×40 cm; 1 conf. cotone; ' +
      '1 maschera con visiera; 1 paio forbici 14,5 cm; 2 pinzette sterili; 3 lacci emostatici; ' +
      '1 sfigmomanometro + stetoscopio; 2 coperte sterili 40×60 cm; 2 conf. ghiaccio istantaneo monouso; ' +
      '1 termometro digitale; 2 sacchetti rifiuti; 3 soluzioni irriganti 500 ml.\n\n' +
      'Prezzo 80,00 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 10 a 24 pezzi (72,00 €), 15% da 25 pezzi (68,00 €).\n\n' +
      'Linea: Emergenza e pronto soccorso › Pronto soccorso.',
    downloadId: '158650',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 80 },
      { minQuantity: 10, unitPrice: 72 },
      { minQuantity: 25, unitPrice: 68 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '34184',
    name: 'KIT PICCOLO "A" - in valigetta plastica',
    price: 20,
    features: {
      Tipo: 'Kit dispositivi medici',
      Formato: 'Valigetta plastica "A"',
      Dimensioni: '290×215×90 mm',
      Peso: '1,4 kg',
      Norma: 'D.M. 388 art. 2',
      RDM: '135951',
      EAN: '8034028010897',
      PARAF: '910552710',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34184.jpg',
    description:
      'Kit piccolo di primo soccorso in valigetta plastica "A", consigliato per uffici o laboratori fino a 2 persone. ' +
      'Conforme D.M. 388 art. 2. Dimensioni 290×215×90 mm, peso 1,4 kg. ' +
      'Codice GIMA 34184. RDM 135951. EAN 8034028010897. PARAF 910552710.\n\n' +
      'Contenuto standard: 1 flacone soluzione antisettica 125 ml; 2 paia guanti protettivi sterili; ' +
      '1 scatola da 10 cerotti assortiti; 1 rotolo cerotto adesivo 2,5 cm × 5 m; ' +
      '1 benda di garza 10 cm × 3,5 m; 3 conf. compressa sterile 10×10 cm; ' +
      '1 conf. compressa sterile 18×40 cm; 1 conf. cotone; 1 paio forbici 14,5 cm; ' +
      '1 pinzetta sterile; 1 laccio emostatico; 1 conf. ghiaccio istantaneo monouso; ' +
      '1 sacchetto rifiuti; 1 soluzione irrigante 250 ml.\n\n' +
      'Prezzo 20,00 € al pezzo, imponibile IVA esclusa.\n\n' +
      'Linea: Emergenza e pronto soccorso › Pronto soccorso.',
    downloadId: '158318',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 20 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '34199',
    name: 'KIT PRONTO SOCCORSO ALL. 1 - armadietto metallo',
    price: 90,
    features: {
      Tipo: 'Kit dispositivi medici',
      Formato: 'Armadietto metallico',
      Dimensioni: '460×300×140 mm',
      Peso: '7,5 kg',
      Norma: 'Allegato 1 D.Lgs. 81/2008',
      RDM: '142028',
      EAN: '8056389237904',
      PARAF: '922540582',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/34199.jpg',
    description:
      'Kit pronto soccorso Allegato 1 (D.Lgs. 81/2008) in armadietto metallico. ' +
      'Dimensioni 460×300×140 mm, peso 7,5 kg. Codice GIMA 34199. RDM 142028. ' +
      'EAN 8056389237904. PARAF 922540582.\n\n' +
      'Contenuto standard (Allegato 1): 2 flaconi soluzione antisettica 500 ml; ' +
      '5 paia guanti protettivi sterili; 2 scatole da 10 cerotti assortiti; ' +
      '2 rotoli cerotto adesivo 2,5 cm × 5 m; 1 garza tubolare a rete; ' +
      '10 conf. compressa sterile 10×10 cm; 2 conf. compressa sterile 18×40 cm; ' +
      '1 conf. cotone; 1 maschera con visiera; 1 paio forbici 14,5 cm; 2 pinzette sterili; ' +
      '3 lacci emostatici; 1 sfigmomanometro + stetoscopio; 2 coperte sterili 40×60 cm; ' +
      '2 conf. ghiaccio istantaneo monouso; 1 termometro digitale; 2 sacchetti rifiuti; ' +
      '3 soluzioni irriganti 500 ml.\n\n' +
      'Prezzo 90,00 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 10 a 24 pezzi (81,00 €), 15% da 25 pezzi (76,50 €).\n\n' +
      'Linea: Emergenza e pronto soccorso › Armadietti Medicazione.',
    downloadId: '158650',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 90 },
      { minQuantity: 10, unitPrice: 81 },
      { minQuantity: 25, unitPrice: 76.5 },
    ],
    showQuantityDiscountTable: true,
  },
  // ── Diagnostica / apparecchiature ───────────────────────────────────────────
  {
    gimaSku: '53560',
    name: 'Timpanometro Timpani',
    price: 3000,
    features: {
      Tipo: 'Dispositivo medico Classe IIa',
      Modello: 'Timpani handheld tympanometer',
      'Probe tone': '226 Hz a 85 dB SPL',
      Display: 'Touch-screen colore 2,8"',
      Dimensioni: '65 × 44 × 240 mm',
      Peso: '340 g',
      Memoria: '50 pazienti',
      Software: 'Inventis Maestro (compatibile Noah)',
      RDM: '2351784',
      CND: 'Z12149005',
      EAN: '8054187380747',
      Unità: '1 pezzo',
    },
    imageUrl: 'https://www.gimaitaly.com/images/prodotti/medium/53560.jpg',
    galleryUrls: [
      'https://www.gimaitaly.com/images/prodotti/medium/53560.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/53560_c.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/53560_a.jpg',
      'https://www.gimaitaly.com/images/prodotti/medium/53560_e.jpg',
    ],
    description:
      "Timpanometro portatile versatile e compatto per valutazioni e screening dell'orecchio medio. " +
      'Interfaccia intuitiva e massima precisione diagnostica per il settore medicale e specialistico.\n\n' +
      'Timpani è un dispositivo leggero, compatto e potente per eseguire test di screening dell’orecchio medio ' +
      'in modo semplice, rapido e accurato. La versione base consente timpanometria automatica con probe tone 226 Hz; ' +
      'licenze opzionali abilitano riflessi acustici e audiometria tonale di screening. Display a colori touch-screen. ' +
      'In dotazione: software Inventis Maestro, cavo USB, alimentatore medicale, olivi assortiti, manuali GB/IT, valigetta.\n\n' +
      'Specifiche: range pressione +200 / −400 daPa; compliance 0,2–8,0 ml a 226 Hz; memoria 50 pazienti; ' +
      'batteria Li-ion (>4 h uso continuo); interfaccia USB; dimensioni 65×44×240 mm; peso 340 g. ' +
      'Classificazione Classe IIa (93/42/CEE). Made in Italy. Codice GIMA 53560. RDM 2351784. EAN 8054187380747.\n\n' +
      'Prezzo 3.000,00 € al pezzo, imponibile IVA esclusa.\n\n' +
      'Linea: Diagnostica › Apparecchiature Diagnostiche.',
    downloadId: '158583',
    quantityPriceTiers: [{ minQuantity: 1, unitPrice: 3000 }],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '23705',
    price: 35,
    packLabel: '25 pz',
    features: { Calibro: '18G', Misura: '1,2×90 mm', Colore: 'Rosa', Marca: 'BD' },
    imageUrl: '/images/gima/23705_b.jpg',
    galleryUrls: ['/images/gima/23705_a.jpg'],
    description:
      'Aghi spinali BD Quincke 18G (1,2×90 mm), codice colore rosa, punta lancetta. ' +
      'Confezione da 25 pezzi. Codice GIMA 23705. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '',
  },
  {
    gimaSku: '23707',
    price: 35,
    packLabel: '25 pz',
    features: { Calibro: '20G', Misura: '0,9×90 mm', Colore: 'Giallo', Marca: 'BD' },
    imageUrl: '/images/gima/23707_b.jpg',
    galleryUrls: ['/images/gima/23707_a.jpg'],
    description:
      'Aghi spinali BD Quincke 20G (0,9×90 mm), codice colore giallo. ' +
      'Confezione da 25 pezzi. Codice GIMA 23707. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '158635',
  },
  {
    gimaSku: '23709',
    price: 35,
    packLabel: '25 pz',
    features: { Calibro: '22G', Misura: '0,7×90 mm', Colore: 'Nero', Marca: 'BD' },
    imageUrl: '/images/gima/23709_a.jpg',
    galleryUrls: ['/images/gima/23709_b.jpg'],
    description:
      'Aghi spinali BD Quincke 22G (0,7×90 mm), codice colore nero. ' +
      'Confezione da 25 pezzi. Codice GIMA 23709. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '158635',
  },
  {
    gimaSku: '23716',
    price: 35,
    packLabel: '50 pz',
    features: { Calibro: '20G', Lunghezza: '32 mm', Tipo: 'BD Venflon sterile' },
    imageUrl: '/images/gima/23716.jpg',
    description:
      'Cannula venosa BD Venflon 20G (1,1×32 mm), sterile, linea standard. ' +
      'Confezione da 50 pezzi. Codice GIMA 23716. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '158223',
  },
  {
    gimaSku: '23717',
    price: 35,
    packLabel: '50 pz',
    features: { Calibro: '22G', Lunghezza: '25 mm', Tipo: 'BD Venflon sterile' },
    imageUrl: '/images/gima/23717.jpg',
    description:
      'Cannula venosa BD Venflon 22G (0,9×25 mm), sterile, linea standard. ' +
      'Confezione da 50 pezzi. Codice GIMA 23717. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '158223',
  },
  {
    gimaSku: '23712',
    price: 60,
    packLabel: '50 pz',
    features: { Calibro: '18G', Lunghezza: '32 mm', Tipo: 'BD Venflon Pro Safety sterile' },
    imageUrl: '/images/gima/23712.jpg',
    description:
      'Cannula venosa BD Venflon Pro Safety 18G (1,3×32 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23712. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '180345',
  },
  {
    gimaSku: '23713',
    price: 60,
    packLabel: '50 pz',
    features: { Calibro: '20G', Lunghezza: '32 mm', Tipo: 'BD Venflon Pro Safety sterile' },
    imageUrl: '/images/gima/23713.jpg',
    description:
      'Cannula venosa BD Venflon Pro Safety 20G (1,1×32 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23713. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '180345',
  },
  {
    gimaSku: '23714',
    price: 60,
    packLabel: '50 pz',
    features: { Calibro: '22G', Lunghezza: '25 mm', Tipo: 'BD Venflon Pro Safety sterile' },
    imageUrl: '/images/gima/23714.jpg',
    description:
      'Cannula venosa BD Venflon Pro Safety 22G (0,9×25 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23714. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '180345',
  },
  {
    gimaSku: '26580',
    price: 3.5,
    features: { Materiale: 'Acciaio inox', Dimensioni: '162×77×31 mm' },
    imageUrl: '/images/gima/26580.jpg',
    description:
      'Bacinella reniforme in acciaio inox, dimensioni 162×77×31 mm (circa 190 ml). ' +
      'Per medicazione e uso chirurgico; lavabile e riutilizzabile. Codice GIMA 26580. ' +
      'Prezzo 3,50 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 30 a 49 pezzi (3,15 €), 15% da 50 a 99 pezzi (2,98 €), 20% da 100 pezzi (2,80 €).',
    downloadId: '158719',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 3.5 },
      { minQuantity: 30, unitPrice: 3.15 },
      { minQuantity: 50, unitPrice: 2.98 },
      { minQuantity: 100, unitPrice: 2.8 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '26581',
    price: 6,
    features: { Materiale: 'Acciaio inox', Dimensioni: '207×98×39 mm' },
    imageUrl: '/images/gima/26581.jpg',
    description:
      'Bacinella reniforme in acciaio inox, dimensioni 207×98×39 mm (circa 400 ml). Codice GIMA 26581. ' +
      'Prezzo 6,00 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 30 a 49 pezzi (5,40 €), 15% da 50 a 99 pezzi (5,10 €), 20% da 100 pezzi (4,80 €).',
    downloadId: '',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 6 },
      { minQuantity: 30, unitPrice: 5.4 },
      { minQuantity: 50, unitPrice: 5.1 },
      { minQuantity: 100, unitPrice: 4.8 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '26698',
    name: 'BISTURI RETTO - 13 cm',
    price: 2.5,
    features: { Tipo: 'Bisturi retto', Lunghezza: '13 cm' },
    imageUrl: '/images/gima/big-26703.jpg',
    description:
      'Bisturi retto 13 cm. Codice GIMA 26698. ' +
      'Prezzo 2,50 € al pezzo, imponibile IVA esclusa. ' +
      'Sconto quantità: 10% da 50 a 99 pezzi (2,25 €), 15% da 100 a 199 pezzi (2,13 €), ' +
      '20% da 200 a 499 pezzi (2,00 €), 30% da 500 pezzi (1,75 €). ' +
      'GIMA non pubblica un JPEG per lo SKU 26698: in catalogo resta la foto dello strumento (file 26703).',
    downloadId: '158344',
    quantityPriceTiers: [
      { minQuantity: 1, unitPrice: 2.5 },
      { minQuantity: 50, unitPrice: 2.25 },
      { minQuantity: 100, unitPrice: 2.13 },
      { minQuantity: 200, unitPrice: 2 },
      { minQuantity: 500, unitPrice: 1.75 },
    ],
    showQuantityDiscountTable: true,
  },
  {
    gimaSku: '23662',
    price: 170,
    packLabel: '50 pz',
    features: { Calibro: '18G', Lunghezza: '45 mm', Tipo: 'Introcan Safety B-Braun sterile' },
    imageUrl: '/images/gima/23662.jpg',
    description:
      'Catetere venoso periferico INTROCAN SAFETY B-Braun 18G (1,3×45 mm), sterile, con dispositivo di sicurezza, radiopaco. ' +
      'Confezione da 50 pezzi. Codice GIMA 23662. Prezzo 170,00 € a confezione, imponibile IVA esclusa.',
    downloadId: '158863',
  },
]

const GIMA_OVERRIDE_BY_SKU = new Map(GIMA_CATALOG_OVERRIDES.map((row) => [row.gimaSku, row]))

function numericGimaSku(value: string): string | null {
  const s = String(value ?? '').trim().toLowerCase()
  const m = s.match(/^(?:gima-)?(\d{5})(?:[_-].*)?$/)
  return m?.[1] ?? null
}

function gimaCatalogOverrideForProduct(
  product: Pick<OfficeProduct, 'id' | 'producerCode' | 'name'>,
): GimaCatalogOverride | null {
  const fromId = numericGimaSku(product.id)
  if (fromId && GIMA_OVERRIDE_BY_SKU.has(fromId)) return GIMA_OVERRIDE_BY_SKU.get(fromId) ?? null
  const fromSku = numericGimaSku(product.producerCode)
  if (fromSku && GIMA_OVERRIDE_BY_SKU.has(fromSku)) return GIMA_OVERRIDE_BY_SKU.get(fromSku) ?? null
  const name = String(product.name ?? '').trim().toLowerCase()
  if (name.includes('elettrod')) {
    if (name.includes('gel') && name.includes('48-50')) return GIMA_OVERRIDE_BY_SKU.get('33344') ?? null
    if (name.includes('36-40')) return GIMA_OVERRIDE_BY_SKU.get('33314') ?? null
    if (name.includes('pe-foam') && name.includes('48-50')) return GIMA_OVERRIDE_BY_SKU.get('33371') ?? null
  }
  if (name.includes('carta termica') && name.includes('ecg')) {
    if (name.includes('215x25')) return GIMA_OVERRIDE_BY_SKU.get('32950') ?? null
    if (name.includes('80x20')) return GIMA_OVERRIDE_BY_SKU.get('32969') ?? null
    if (name.includes('210x30')) return GIMA_OVERRIDE_BY_SKU.get('32967') ?? null
    if (name.includes('110x20')) return GIMA_OVERRIDE_BY_SKU.get('32970') ?? null
    if (name.includes('210x20')) return GIMA_OVERRIDE_BY_SKU.get('33021') ?? null
  }
  if (name.includes('duofono') && name.includes('yton')) return GIMA_OVERRIDE_BY_SKU.get('49511') ?? null
  if (name.includes('duofono') && name.includes('cardiologico')) {
    return GIMA_OVERRIDE_BY_SKU.get('32550') ?? null
  }
  if (name.includes('duofono') && name.includes('jotarap')) {
    return GIMA_OVERRIDE_BY_SKU.get('32580') ?? null
  }
  if (name.includes('fonendoscopio') && name.includes('yton')) {
    return GIMA_OVERRIDE_BY_SKU.get('49501') ?? null
  }
  if (name.includes('fonendo') && name.includes('regalite')) {
    return GIMA_OVERRIDE_BY_SKU.get('32526') ?? null
  }
  if (name.includes('fonendo') && name.includes('trad')) return GIMA_OVERRIDE_BY_SKU.get('32560') ?? null
  if (name.includes('fonendo') && name.includes('wan')) return GIMA_OVERRIDE_BY_SKU.get('32570') ?? null
  if (name.includes('stetoscopio') && name.includes('linux')) {
    return GIMA_OVERRIDE_BY_SKU.get('32524') ?? null
  }
  if (name.includes('cavo') && name.includes('ecg') && name.includes('vet')) return GIMA_OVERRIDE_BY_SKU.get('33319') ?? null
  if (name.includes('sfigmo') && name.includes('london')) return GIMA_OVERRIDE_BY_SKU.get('32725') ?? null
  if (name.includes('sfigmo') && name.includes('kobe')) return GIMA_OVERRIDE_BY_SKU.get('32690') ?? null
  if (name.includes('sfigmo') && name.includes('minor')) return GIMA_OVERRIDE_BY_SKU.get('32714') ?? null
  if (name.includes('pressione') && name.includes('smart') && name.includes('gima')) {
    return GIMA_OVERRIDE_BY_SKU.get('32921') ?? null
  }
  if (name.includes('pressione') && name.includes('easycheck')) return GIMA_OVERRIDE_BY_SKU.get('49880') ?? null
  if (name.includes('omron') && name.includes('m2')) return GIMA_OVERRIDE_BY_SKU.get('49898') ?? null
  if (name.includes('omron') && name.includes('m3')) return GIMA_OVERRIDE_BY_SKU.get('49907') ?? null
  if (name.includes('contec') && name.includes('300g')) return GIMA_OVERRIDE_BY_SKU.get('33221') ?? null
  if (name.includes('contec') && name.includes('1200g')) return GIMA_OVERRIDE_BY_SKU.get('33224') ?? null
  if (name.includes('contec') && name.includes('600g')) return GIMA_OVERRIDE_BY_SKU.get('33222') ?? null
  if (name.includes('cardioline') && name.includes('ecg200')) return GIMA_OVERRIDE_BY_SKU.get('54205') ?? null
  if (name.includes('neo') && name.includes('t180')) return GIMA_OVERRIDE_BY_SKU.get('54231') ?? null
  if (name.includes('pcecg') || (name.includes('tascabile') && name.includes('ecg'))) {
    return GIMA_OVERRIDE_BY_SKU.get('33236') ?? null
  }
  if (name.includes('videocolposcop') || name.includes('colpro')) {
    return GIMA_OVERRIDE_BY_SKU.get('29620') ?? null
  }
  if (name.includes('colposcop') && name.includes('colpy')) {
    return GIMA_OVERRIDE_BY_SKU.get('29600') ?? null
  }
  if (name.includes('colposcop') && name.includes('alltion') && name.includes('9x')) {
    return GIMA_OVERRIDE_BY_SKU.get('29612') ?? null
  }
  if (
    name.includes('colposcop') &&
    name.includes('alltion') &&
    (name.includes('3,75') || name.includes('3.75') || name.includes('28.000') || name.includes('28000'))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('29613') ?? null
  }
  if (name.includes('gynex') || (name.includes('poltrona') && name.includes('ginecolog'))) {
    return GIMA_OVERRIDE_BY_SKU.get('27520') ?? null
  }
  if (name.includes('lettino') && name.includes('ginecolog') && name.includes('blu')) {
    return GIMA_OVERRIDE_BY_SKU.get('27507') ?? null
  }
  if (name.includes('lettino') && name.includes('ginecolog') && name.includes('verde')) {
    return GIMA_OVERRIDE_BY_SKU.get('27506') ?? null
  }
  if (
    name.includes('letto') &&
    name.includes('ginecolog') &&
    (name.includes('altri colori') || name.includes('altezza variabile'))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('27496') ?? null
  }
  if (
    name.includes('defibrill') &&
    (name.includes('cu-sp1') || name.includes('ipad') || name.includes('aed'))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('35340') ?? null
  }
  if (name.includes('holter') && name.includes('m12')) {
    return GIMA_OVERRIDE_BY_SKU.get('54300') ?? null
  }
  if (name.includes('holter') && name.includes('ecg')) {
    return GIMA_OVERRIDE_BY_SKU.get('35130') ?? null
  }
  if (
    name.includes('dermatoscop') &&
    name.includes('mic') &&
    (name.includes('wifi') || name.includes('wi-fi'))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('32177') ?? null
  }
  if (name.includes('dermatoscop') && name.includes('delta') && name.includes('30')) {
    return GIMA_OVERRIDE_BY_SKU.get('31146') ?? null
  }
  if (name.includes('dermatoscop') && name.includes('gima') && name.includes('2000')) {
    return GIMA_OVERRIDE_BY_SKU.get('31187') ?? null
  }
  if (name.includes('dermatoscop') && name.includes('mini') && name.includes('3000')) {
    return GIMA_OVERRIDE_BY_SKU.get('31158') ?? null
  }
  if (name.includes('cryomega') || (name.includes('criochirurg') && name.includes('16'))) {
    return GIMA_OVERRIDE_BY_SKU.get('30586') ?? null
  }
  if (name.includes('lenzuolin') && name.includes('politenato')) {
    return GIMA_OVERRIDE_BY_SKU.get('27415') ?? null
  }
  if (name.includes('lenzuolin') && name.includes('100m') && name.includes('50')) {
    return GIMA_OVERRIDE_BY_SKU.get('27427') ?? null
  }
  if (
    name.includes('lenzuolin') &&
    name.includes('50m') &&
    name.includes('59') &&
    name.includes('9 rotoli')
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('27428') ?? null
  }
  if (name.includes('lenzuolin') && (name.includes('47,5') || name.includes('47.5'))) {
    return GIMA_OVERRIDE_BY_SKU.get('27411') ?? null
  }
  if (name.includes('lenzuolin') && name.includes('80m') && name.includes('59')) {
    return GIMA_OVERRIDE_BY_SKU.get('27419') ?? null
  }
  if (name.includes('lenzuolin') && name.includes('monovelo')) {
    return GIMA_OVERRIDE_BY_SKU.get('27410') ?? null
  }
  if (
    name.includes('lettino') &&
    (name.includes('legno') || name.includes('visita') || name.includes('visitato'))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('27416') ?? null
  }
  if (name.includes('multired') || (name.includes('kit grande') && name.includes('valigetta'))) {
    return GIMA_OVERRIDE_BY_SKU.get('34193') ?? null
  }
  if (name.includes('kit grande') && name.includes('cassetta') && name.includes('plastica')) {
    return GIMA_OVERRIDE_BY_SKU.get('34195') ?? null
  }
  if (name.includes('kit piccolo') && (name.includes('"a"') || name.includes('valigetta'))) {
    return GIMA_OVERRIDE_BY_SKU.get('34184') ?? null
  }
  if (
    name.includes('34199') ||
    (name.includes('armadiet') &&
      name.includes('metallo') &&
      (name.includes('all. 1') ||
        name.includes('all 1') ||
        name.includes('allegato 1') ||
        name.includes('pronto soccorso')))
  ) {
    return GIMA_OVERRIDE_BY_SKU.get('34199') ?? null
  }
  if (name.includes('timpani') || name.includes('timpanometr')) {
    return GIMA_OVERRIDE_BY_SKU.get('53560') ?? null
  }
  if (name.includes('bisturi') && name.includes('retto') && name.includes('13')) {
    return GIMA_OVERRIDE_BY_SKU.get('26698') ?? null
  }
  return null
}

/** Listino, documenti e galleria GIMA Astro Medical (anche dopo merge DB). */
export function applyLegacyAstroMedicalProductOverrides(product: OfficeProduct): OfficeProduct {
  const spec = gimaCatalogOverrideForProduct(product)
  if (!spec) return product
  const imageUrl = spec.imageUrl?.trim() || product.imageUrl
  const gallery = (spec.galleryUrls?.length ? spec.galleryUrls : product.imageGalleryUrls ?? [])
    .map((url) => url.trim())
    .filter((url) => url && url !== imageUrl)
  return {
    ...product,
    ...(spec.name?.trim() ? { name: spec.name.trim() } : {}),
    ...(typeof spec.price === 'number' ? { price: spec.price } : {}),
    ...(spec.description?.trim() ? { description: spec.description } : {}),
    imageUrl,
    brochureUrl: `https://www.gimaitaly.com/Catalogo/PrintDataSheet?sku=${spec.gimaSku}`,
    brochureLinkLabel: 'Scheda Tecnica',
    ...(spec.downloadId.trim()
      ? {
          catalogPagePdfUrl: `https://www.gimaitaly.com/Download/${spec.downloadId}/${spec.gimaSku}`,
          catalogPagePdfLabel: 'Manuale / Documento PDF',
        }
      : {}),
    ...(spec.quantityPriceTiers
      ? {
          quantityPriceTiers: spec.quantityPriceTiers.map((t) => ({ ...t })),
          showQuantityDiscountTable: spec.showQuantityDiscountTable === true,
        }
      : {}),
    ...(typeof spec.minOrderQuantity === 'number' ? { minOrderQuantity: spec.minOrderQuantity } : {}),
    ...(typeof spec.orderQuantityStep === 'number' ? { orderQuantityStep: spec.orderQuantityStep } : {}),
    ...(typeof spec.vatRate === 'number' ? { vatRate: spec.vatRate } : {}),
    imageGalleryUrls: gallery.length ? gallery : undefined,
    mainFeatures: {
      ...(product.mainFeatures ?? {}),
      'Codice GIMA': spec.gimaSku,
      ...(spec.packLabel ? { Confezione: spec.packLabel } : {}),
      ...(spec.features ?? {}),
    },
  }
}

export function buildLegacyAstroMedicalOfficeProducts(): OfficeProduct[] {
  return getAllMedicalProducts().map((m) => {
    const gimaSku = String(m.gimaSku ?? '').trim()
    const id = gimaSku
      ? `gima-${gimaSku}`
      : gimaOfficeProductIdFromImageUrl(m.imageUrl) ??
        `${LEGACY_ASTRO_MEDICAL_OFFICE_ID_PREFIX}${m.sku}`
    return applyLegacyAstroMedicalProductOverrides({
      id,
      name: m.name.trim(),
      brand: 'Gima',
      producerCode: id,
      category: LINEA_ASTRO_MEDICAL_CATEGORY,
      subcategory: (m.categoryPath[0] ?? 'Medical').trim(),
      mainFeatures: {},
      imageUrl: (m.imageUrl ?? '').trim(),
      price: m.price,
      description: officeDescription(m),
    })
  })
}
