import type { OfficeProduct } from '../types/officeProduct'
import { gimaOfficeProductIdFromImageUrl } from '../lib/gimaImageStem'
import { LINEA_ASTRO_MEDICAL_CATEGORY } from './iHealthAstroMedicalProducts'

/** Cateteri IV, aghi Quincke e cannule BD / B-Braun (listino imponibile IVA esclusa). */
export const IV_CANNULA_OFFICE_ID_PREFIX = 'AF-IVCANN-'

let ivCannulaGimaIdSet: ReadonlySet<string> | null = null

export function isIvCannulaAstroMedicalOfficeProductId(id: string): boolean {
  const s = String(id ?? '').trim()
  if (!s.startsWith('gima-')) return false
  ivCannulaGimaIdSet ??= new Set(buildIvCannulaAstroMedicalOfficeProducts().map((p) => p.id))
  return ivCannulaGimaIdSet.has(s)
}

type IvRow = {
  slug: string
  name: string
  brand: string
  priceImponible: number
  imageUrl: string
  description: string
  subcategory?: string
  galleryUrls?: readonly string[]
  packLabel?: string
  gimaSku?: string
  downloadId?: string
}

const P = IV_CANNULA_OFFICE_ID_PREFIX

const IV_CANNULA_CATALOG: readonly IvRow[] = [
  {
    slug: 'gima-23662',
    name: 'CATETERE IV INTROCAN SAFETY B-BRAUN 18G 45 mm — sterile — GIMA 23662',
    brand: 'B.Braun',
    priceImponible: 170,
    imageUrl: '/images/gima/23662.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Catetere venoso periferico INTROCAN SAFETY B-Braun 18G (1,3×45 mm), sterile, con dispositivo di sicurezza, radiopaco. ' +
      'Confezione da 50 pezzi. Codice GIMA 23662. Prezzo 170,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23663',
    name: 'CATETERE IV INTROCAN SAFETY B-BRAUN 20G 32 mm — sterile — GIMA 23663',
    brand: 'B.Braun',
    priceImponible: 170,
    gimaSku: '23663',
    downloadId: '158863',
    packLabel: '50 pz',
    imageUrl: '/images/gima/big-23663.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Catetere venoso periferico INTROCAN SAFETY B-Braun 20G (1,1×32 mm), sterile, con dispositivo di sicurezza. ' +
      'Confezione da 50 pezzi. Codice GIMA 23663. Prezzo 170,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23664',
    name: 'CATETERE IV INTROCAN SAFETY B-BRAUN 22G 25 mm — sterile — GIMA 23664',
    brand: 'B.Braun',
    priceImponible: 170,
    gimaSku: '23664',
    downloadId: '158863',
    packLabel: '50 pz',
    imageUrl: '/images/gima/big-23664.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Catetere venoso periferico INTROCAN SAFETY B-Braun 22G (0,9×25 mm), sterile, con dispositivo di sicurezza. ' +
      'Confezione da 50 pezzi. Codice GIMA 23664. Prezzo 170,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23705',
    name: 'AGHI BD QUINCKE 18G — 1,2×90 mm — rosa — GIMA 23705',
    brand: 'BD',
    priceImponible: 35,
    imageUrl: '/images/gima/23705_b.jpg',
    galleryUrls: ['/images/gima/23705_a.jpg'],
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Aghi spinali BD Quincke 18G (1,2×90 mm), codice colore rosa, punta lancetta. ' +
      'Confezione da 25 pezzi. Codice GIMA 23705. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23707',
    name: 'AGHI BD QUINCKE 20G — 0,9×90 mm — giallo — GIMA 23707',
    brand: 'BD',
    priceImponible: 35,
    imageUrl: '/images/gima/23707_b.jpg',
    galleryUrls: ['/images/gima/23707_a.jpg'],
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Aghi spinali BD Quincke 20G (0,9×90 mm), codice colore giallo. ' +
      'Confezione da 25 pezzi. Codice GIMA 23707. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23709',
    name: 'AGHI BD QUINCKE 22G — 0,7×90 mm — nero — GIMA 23709',
    brand: 'BD',
    priceImponible: 35,
    imageUrl: '/images/gima/23709_a.jpg',
    galleryUrls: ['/images/gima/23709_b.jpg'],
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Aghi spinali BD Quincke 22G (0,7×90 mm), codice colore nero. ' +
      'Confezione da 25 pezzi. Codice GIMA 23709. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23712',
    name: 'AGO CANNULA BD VENFLON PRO SAFETY 18G 32 mm — sterile — GIMA 23712',
    brand: 'BD',
    priceImponible: 60,
    imageUrl: '/images/gima/23712.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Cannula venosa BD Venflon Pro Safety 18G (1,3×32 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23712. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23713',
    name: 'AGO CANNULA BD VENFLON PRO SAFETY 20G 32 mm — sterile — GIMA 23713',
    brand: 'BD',
    priceImponible: 60,
    imageUrl: '/images/gima/23713.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Cannula venosa BD Venflon Pro Safety 20G (1,1×32 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23713. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23714',
    name: 'AGO CANNULA BD VENFLON PRO SAFETY 22G 25 mm — sterile — GIMA 23714',
    brand: 'BD',
    priceImponible: 60,
    imageUrl: '/images/gima/23714.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Cannula venosa BD Venflon Pro Safety 22G (0,9×25 mm), sterile, con meccanismo di sicurezza integrato. ' +
      'Confezione da 50 pezzi. Codice GIMA 23714. Prezzo 60,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23716',
    name: 'AGO CANNULA BD VENFLON 20G 32 mm — sterile — GIMA 23716',
    brand: 'BD',
    priceImponible: 35,
    imageUrl: '/images/gima/23716.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Cannula venosa BD Venflon 20G (1,1×32 mm), sterile, linea standard. ' +
      'Confezione da 50 pezzi. Codice GIMA 23716. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23717',
    name: 'AGO CANNULA BD VENFLON 22G 25 mm — sterile — GIMA 23717',
    brand: 'BD',
    priceImponible: 35,
    imageUrl: '/images/gima/23717.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Cannula venosa BD Venflon 22G (0,9×25 mm), sterile, linea standard. ' +
      'Confezione da 50 pezzi. Codice GIMA 23717. Prezzo 35,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23733',
    name: 'CATETERE IV VASOFIX SAFETY PUR B-BRAUN 18G 45 mm — sterile — GIMA 23733',
    brand: 'B.Braun',
    priceImponible: 80,
    gimaSku: '23733',
    downloadId: '158863',
    packLabel: '50 pz',
    imageUrl: '/images/gima/big-23733.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Catetere VASOFIX Safety PUR B-Braun 18G (1,3×45 mm), sterile, poliuretano radiopaco con dispositivo di sicurezza. ' +
      'Confezione da 50 pezzi. Codice GIMA 23733. Prezzo 80,00 € a confezione, imponibile IVA esclusa.',
  },
  {
    slug: 'gima-23734',
    name: 'CATETERE IV VASOFIX SAFETY PUR B-BRAUN 20G 33 mm — sterile — GIMA 23734',
    brand: 'B.Braun',
    priceImponible: 80,
    gimaSku: '23734',
    downloadId: '158863',
    packLabel: '50 pz',
    imageUrl: '/images/gima/big-23734.jpg',
    subcategory: 'Aghi, cateteri e cannule',
    description:
      'Catetere VASOFIX Safety PUR B-Braun 20G (1,1×33 mm), sterile, poliuretano radiopaco con dispositivo di sicurezza. ' +
      'Confezione da 50 pezzi. Codice GIMA 23734. Prezzo 80,00 € a confezione, imponibile IVA esclusa.',
  },
] as const

function ivRowForSlug(slug: string): IvRow {
  const row = IV_CANNULA_CATALOG.find((r) => r.slug === slug)
  if (!row) throw new Error(`Unknown IV cannula catalog slug: ${slug}`)
  return row
}

function ivGimaIdForSlug(slug: string): string {
  const row = ivRowForSlug(slug)
  if (row.slug.startsWith('gima-')) return row.slug
  return gimaOfficeProductIdFromImageUrl(row.imageUrl) ?? `${P}${slug}`
}

export function ivCannulaCanonicalProductId(productId: string): string {
  const raw = String(productId ?? '').trim()
  if (!raw) return ''
  if (raw.startsWith(P)) {
    return ivGimaIdForSlug(raw.slice(P.length))
  }
  return raw
}

const INTROCAN_IDS = [
  ivGimaIdForSlug('gima-23662'),
  ivGimaIdForSlug('gima-23663'),
  ivGimaIdForSlug('gima-23664'),
] as const

const QUINCKE_IDS = [
  ivGimaIdForSlug('gima-23705'),
  ivGimaIdForSlug('gima-23707'),
  ivGimaIdForSlug('gima-23709'),
] as const

const VENFLON_PRO_IDS = [
  ivGimaIdForSlug('gima-23712'),
  ivGimaIdForSlug('gima-23713'),
  ivGimaIdForSlug('gima-23714'),
] as const

const VENFLON_IDS = [ivGimaIdForSlug('gima-23716'), ivGimaIdForSlug('gima-23717')] as const

const VASOFIX_IDS = [ivGimaIdForSlug('gima-23733'), ivGimaIdForSlug('gima-23734')] as const

function relatedFromGroup(group: readonly string[], id: string, max = 12): string[] {
  return group.filter((x) => x !== id).slice(0, max)
}

export function ivCannulaRelatedIdsForProductId(productId: string): string[] {
  const id = ivCannulaCanonicalProductId(productId)

  if (INTROCAN_IDS.includes(id as (typeof INTROCAN_IDS)[number])) {
    return relatedFromGroup(INTROCAN_IDS, id)
  }
  if (QUINCKE_IDS.includes(id as (typeof QUINCKE_IDS)[number])) {
    return relatedFromGroup(QUINCKE_IDS, id)
  }
  if (VENFLON_PRO_IDS.includes(id as (typeof VENFLON_PRO_IDS)[number])) {
    return relatedFromGroup(VENFLON_PRO_IDS, id)
  }
  if (VENFLON_IDS.includes(id as (typeof VENFLON_IDS)[number])) {
    return relatedFromGroup(VENFLON_IDS, id)
  }
  if (VASOFIX_IDS.includes(id as (typeof VASOFIX_IDS)[number])) {
    return relatedFromGroup(VASOFIX_IDS, id)
  }

  return [
    ...INTROCAN_IDS,
    ...QUINCKE_IDS,
    ...VENFLON_PRO_IDS,
    ...VENFLON_IDS,
    ...VASOFIX_IDS,
  ]
    .filter((x) => x !== id)
    .slice(0, 12)
}

export function buildIvCannulaAstroMedicalOfficeProducts(): OfficeProduct[] {
  return IV_CANNULA_CATALOG.map((row) => {
    const id = row.slug.startsWith('gima-')
      ? row.slug
      : gimaOfficeProductIdFromImageUrl(row.imageUrl) ?? `${P}${row.slug}`
    const gallery = (row.galleryUrls ?? [])
      .map((url) => url.trim())
      .filter((url) => url && url !== row.imageUrl)
    return {
      id,
      name: row.name,
      brand: row.brand,
      producerCode: id,
      category: LINEA_ASTRO_MEDICAL_CATEGORY,
      subcategory: row.subcategory ?? 'Aghi, cateteri e cannule',
      mainFeatures: {
        ...(row.gimaSku ? { 'Codice GIMA': row.gimaSku } : {}),
        ...(row.packLabel ? { Confezione: row.packLabel } : {}),
      },
      imageUrl: row.imageUrl,
      imageGalleryUrls: gallery.length ? [...gallery] : undefined,
      price: row.priceImponible,
      description: row.description,
      ...(row.gimaSku
        ? {
            brochureUrl: `https://www.gimaitaly.com/Catalogo/PrintDataSheet?sku=${row.gimaSku}`,
            brochureLinkLabel: 'Scheda Tecnica',
          }
        : {}),
      ...(row.gimaSku && row.downloadId
        ? {
            catalogPagePdfUrl: `https://www.gimaitaly.com/Download/${row.downloadId}/${row.gimaSku}`,
            catalogPagePdfLabel: 'Manuale / Documento PDF',
          }
        : {}),
    }
  })
}
