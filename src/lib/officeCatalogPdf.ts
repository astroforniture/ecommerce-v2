/**
 * Generazione catalogo PDF (shop ufficio/cancelleria) per stampa fronte-retro.
 * Esclude Astro Medical / GIMA, Modulistica e (solo PDF) alcune sezioni/articoli.
 * Pagine di presentazione a piena pagina prima delle sezioni indicate.
 * Nessun prezzo. Sconti quantità in rosso, maiuscolo, +3 pt rispetto al corpo.
 *
 * Sequenza:
 *  1 Copertina (piena)
 *  2–3 Indice unico su doppia facciata (apertura affiancata)
 *  4… Prodotti (inizia sempre a pagina 4, pari / sinistra)
 *  [eventuale pagina Note se i prodotti finiscono su pagina pari]
 *  Ultima Retrocopertina su pagina PARI (totale pagine sempre pari)
 */

import { jsPDF } from 'jspdf'
import type { OfficeProduct } from '../types/officeProduct'
import {
  fetchOfficeProductsFromSupabase,
  OFFICE_CATALOG_DATA_REVISION,
} from '../api/officeProductsSupabase'
import { isGeneralOfficeShopCatalogProduct } from './isGeneralOfficeShopCatalogProduct'
import { getInjectedLocalCatalogProducts } from './timbroAziendeFarmacieProduct'
import { productCatalogKey } from './productRoutes'
import { SITE_BRAND_NAME, SITE_ORIGIN } from './siteSeo'
import { MODULISTICA_CATEGORY } from '../data/modulisticaCatalog'
import { withOfficeImageCacheBust } from './officeImageCacheBust'
import {
  COMPANY_ADDRESS_MANTOVA,
  COMPANY_ADDRESS_PORTO,
  COMPANY_EMAIL,
  COMPANY_LANDLINE_DISPLAY,
  COMPANY_MOBILE_DISPLAY,
  COMPANY_TRADE_NAME,
} from '../data/companyContacts'
import publicCatalogImageIndex from '../data/publicCatalogImageIndex.json'

export type OfficeCatalogPdfProgress = {
  phase: 'loading' | 'rendering' | 'done'
  current: number
  total: number
}

export type CatalogPdfMissingImage = {
  sku: string
  name: string
  category: string
  subcategory: string
  imageUrl: string
}

export type CatalogPdfPageEntry = {
  page: number
  role: 'cover' | 'index' | 'intro' | 'products' | 'notes' | 'back-cover'
  label: string
}

export type DownloadOfficeCatalogPdfResult = {
  count: number
  missingImages: CatalogPdfMissingImage[]
  /** Articoli con immagine effettivamente renderizzata nel PDF. */
  imagesLoaded: number
  /** Articoli senza immagine utilizzabile (nessun riquadro vuoto disegnato). */
  imagesMissing: number
  pageCount: number
  pageSequence: CatalogPdfPageEntry[]
}

const LOCAL_IMAGE_BY_STEM = publicCatalogImageIndex.byStem as Record<string, string>

function isSiteLocalPath(url: string): boolean {
  const u = url.trim()
  if (!u) return false
  if (u.startsWith('/') && !u.startsWith('//')) return true
  try {
    const parsed = new URL(u.startsWith('//') ? `https:${u}` : u)
    const host = parsed.hostname.replace(/^www\./, '')
    return host === 'asforniture.it' || host === 'localhost' || host === '127.0.0.1'
  } catch {
    return false
  }
}

/** Candidati locali in public/ per SKU / nome file (indice generato da public/). */
function localImageCandidatesForProduct(p: OfficeProduct): string[] {
  const sku = productSku(p).toLowerCase()
  const out: string[] = []
  const push = (path: string | undefined) => {
    if (!path?.trim()) return
    if (!out.includes(path)) out.push(path)
  }

  if (sku) {
    push(LOCAL_IMAGE_BY_STEM[sku])
    push(LOCAL_IMAGE_BY_STEM[`carta-termica-${sku}`])
    // Match stem che contiene lo SKU (solo SKU lunghi: evita falsi positivi)
    if (sku.length >= 5) {
      for (const [stem, web] of Object.entries(LOCAL_IMAGE_BY_STEM)) {
        if (stem === sku || stem.includes(sku)) push(web)
      }
    }
  }

  const raw = (p.imageUrl ?? '').trim().split('?')[0] ?? ''
  if (raw.startsWith('/')) push(raw)
  // /shopper-carta-cover.jpg → anche /images/shopper-carta-cover.jpg
  if (raw.startsWith('/') && !raw.startsWith('/images/')) {
    push(`/images${raw}`)
  }

  return out
}

function enrichProductWithLocalImage(p: OfficeProduct): OfficeProduct {
  const primary = (p.imageUrl ?? '').trim()
  if (primary && isSiteLocalPath(primary)) {
    // Preferisci path /images/ se esiste nell'indice
    const noq = primary.split('?')[0] ?? primary
    if (noq.startsWith('/') && !noq.startsWith('/images/')) {
      const alt = `/images${noq}`
      if (Object.values(LOCAL_IMAGE_BY_STEM).includes(alt)) {
        return { ...p, imageUrl: alt }
      }
    }
    return p
  }

  const local = localImageCandidatesForProduct(p)[0]
  if (local) return { ...p, imageUrl: local }
  return p
}

const ASSET = {
  cover: '/images/catalog/catalogo-copertina.jpg',
  backCover: '/images/catalog/catalogo-retrocopertina.jpg',
  logo: '/images/catalog/logo-astro-forniture.png',
} as const

/** Prodotti da pagina 4: 8 schede, 2 colonne × 4 righe. */
const COLS = 2
const ROWS = 4
const PRODUCTS_PER_PAGE = COLS * ROWS
const DESC_MAX_CHARS = 140
const SITE_URL_DISPLAY = 'www.asforniture.it'
const SITE_URL_HREF = 'https://www.asforniture.it'

/** Margini stampa fronte-retro (mm): dorso interno più ampio. */
const MARGIN_OUTER = 11
const MARGIN_INNER = 18
const MARGIN_TOP = 12
const MARGIN_BOTTOM = 16

type PageMargins = { left: number; right: number; top: number; bottom: number }

/** Pagine dispari = recto (destra) → dorso a sinistra; pari = verso (sinistra) → dorso a destra. */
function marginsForPrintedPage(printedPage: number): PageMargins {
  const odd = printedPage % 2 === 1
  return {
    left: odd ? MARGIN_INNER : MARGIN_OUTER,
    right: odd ? MARGIN_OUTER : MARGIN_INNER,
    top: MARGIN_TOP,
    bottom: MARGIN_BOTTOM,
  }
}

type CatalogSection = {
  category: string
  subcategory: string
  products: OfficeProduct[]
}

type ProductPagePlan = {
  kind: 'products'
  category: string
  subcategory: string
  showSectionHeader: boolean
  products: OfficeProduct[]
  /** Numero stampato (inizia da 4). */
  printedPage: number
}

type IntroPagePlan = {
  kind: 'intro'
  printedPage: number
  sectionKey: string
  imagePath: string
  label: string
}

type CatalogPagePlan = ProductPagePlan | IntroPagePlan

/** Corpo descrizione scheda (pt). Gli sconti quantità sono +3 pt. */
const CARD_BODY_PT = 7
const CARD_QTY_PT = CARD_BODY_PT + 3

const PDF_EXCLUDED_PRODUCT_KEYS = new Set([
  '7145tx-turchese',
  '7360pt-nero',
  '3e94050a-21de-447f-8d75-c70f924c3cb0',
  'dc3cfa20-71e2-4f7d-941f-39bd09bf26e5',
  'b9ab2a9a-db5a-4ec9-9c68-89aa7931464c',
  '93454',
  '89959',
])

/** Immagini HD locali, solo per il PDF (non alterano il catalogo sito). */
const PDF_FORCED_LOCAL_IMAGES: ReadonlyArray<{
  sku: string
  nameNeedles: readonly string[]
  image: string
}> = [
  {
    sku: '613ac1b2-97bd-4419-a340-c1b1de75f6e5',
    nameNeedles: ['big sei rota', '20 cm', 'blu'],
    image: '/images/catalogo-import/613ac1b2-97bd-4419-a340-c1b1de75f6e5.jpg',
  },
  {
    sku: 'a78864bf-191f-40c2-a2c7-79ee270b450d',
    nameNeedles: ['big sei rota', '20 cm', 'rosso'],
    image: '/images/catalogo-import/a78864bf-191f-40c2-a2c7-79ee270b450d.jpg',
  },
  {
    sku: 'e34eec11-7d18-4603-81be-0c1aced22523',
    nameNeedles: ['eurobox', 'dorso 10', 'giallo'],
    image: '/images/catalogo-import/e34eec11-7d18-4603-81be-0c1aced22523.jpg',
  },
  {
    sku: 'a59b67d7-1ab1-4ba5-8167-411d94c0fb73',
    nameNeedles: ['eurobox', 'dorso 10', 'blu'],
    image: '/images/catalogo-import/a59b67d7-1ab1-4ba5-8167-411d94c0fb73.jpg',
  },
]

const PDF_SECTION_INTROS: ReadonlyArray<{
  id: string
  imagePath: string
  label: string
  match: (category: string, subcategory: string) => boolean
}> = [
  {
    id: 'agende-giornaliere',
    imagePath: '/images/catalog/presentazioni/agende-intempo-2027.jpg',
    label: 'Presentazione Agende e planner Intempo 2027',
    match: (category, subcategory) => {
      const cat = normCatalogLabel(category)
      const sub = normCatalogLabel(subcategory)
      const combined = normCatalogLabel(`${category} ${subcategory}`)
      return cat === 'agende' && (sub.includes('giornalier') || combined.includes('agende giornalier'))
    },
  },
  {
    id: 'archivio',
    imagePath: '/images/catalog/presentazioni/archivio-ufficio.jpg',
    label: "Presentazione Archivio e forniture d'ufficio",
    match: (category) => normCatalogLabel(category) === 'archivio',
  },
  {
    id: 'cancelleria',
    imagePath: '/images/catalog/presentazioni/cancelleria.jpg',
    label: "Presentazione Cancelleria",
    match: (category) => normCatalogLabel(category) === 'cancelleria',
  },
  {
    id: 'casse-ditron',
    imagePath: '/images/catalog/presentazioni/casse-pos.jpg',
    label: 'Presentazione Registratori di cassa e POS',
    match: (category, subcategory) => {
      const hay = normCatalogLabel(`${category} ${subcategory}`)
      return hay.includes('macchine per ufficio') && hay.includes('casse ditron')
    },
  },
  {
    id: 'distruggi-documenti',
    imagePath: '/images/catalog/presentazioni/distruggidocumenti.jpg',
    label: 'Presentazione Distruggidocumenti',
    match: (category, subcategory) => {
      const hay = normCatalogLabel(`${category} ${subcategory}`)
      return hay.includes('macchine per ufficio') && hay.includes('distruggi document')
    },
  },
  {
    id: 'etichettatrici',
    imagePath: '/images/catalog/presentazioni/etichettatrici.jpg',
    label: 'Presentazione Etichettatrici',
    match: (category, subcategory) => {
      const hay = normCatalogLabel(`${category} ${subcategory}`)
      return hay.includes('macchine per ufficio') && hay.includes('etichettatric')
    },
  },
  {
    id: 'igiene-attrezzature',
    imagePath: '/images/catalog/presentazioni/igiene-sanitario.jpg',
    label: 'Presentazione Materiale igienico sanitario',
    match: (category, subcategory) => {
      const hay = normCatalogLabel(`${category} ${subcategory}`)
      return hay.includes('prodotti per igiene') && hay.includes('attrezzature e panni')
    },
  },
  {
    id: 'sicurezza-dpi',
    imagePath: '/images/catalog/presentazioni/dpi-professionale.jpg',
    label: 'Presentazione Catalogo DPI',
    match: (category, subcategory) => {
      const hay = normCatalogLabel(`${category} ${subcategory}`)
      return hay.includes('sicurezza') && hay.includes('protezione') && hay.includes('udito')
    },
  },
]

type IndexRow =
  | { kind: 'category'; label: string }
  | { kind: 'sub'; label: string; page: number }

function isModulisticaProduct(p: OfficeProduct): boolean {
  return (
    (p.category ?? '').localeCompare(MODULISTICA_CATEGORY, 'it', {
      sensitivity: 'base',
    }) === 0
  )
}

function normCatalogLabel(value: string | null | undefined): string {
  return (value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[’ʼ`´]/g, "'")
    .replace(/[·•|]/g, ' ')
    .replace(/[–—−]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

function normCatalogCode(value: string | null | undefined): string {
  return (value ?? '').trim().toLowerCase()
}

function productIdentityKeys(p: OfficeProduct): string[] {
  const raw = [productSku(p), p.id, p.producerCode, p.parentSku, productCatalogKey(p)]
  const keys = new Set<string>()
  for (const value of raw) {
    const norm = normCatalogCode(value)
    if (!norm) continue
    keys.add(norm)
    keys.add(norm.replace(/\s+/g, ''))
  }
  return [...keys]
}

function isCartucceTonerLabel(value: string): boolean {
  const n = normCatalogLabel(value).replace(/&/g, ' e ').replace(/\s+/g, ' ').trim()
  return n === 'cartucce e toner' || n === 'cartucce toner' || (n.includes('cartucce') && n.includes('toner'))
}

/** Esclusioni valide solo nel PDF, non nel catalogo del sito. */
function isExcludedFromOfficeCatalogPdf(p: OfficeProduct): boolean {
  if (productIdentityKeys(p).some((k) => PDF_EXCLUDED_PRODUCT_KEYS.has(k))) return true
  const category = normCatalogLabel(p.category)
  const subcategory = normCatalogLabel(p.subcategory)
  const combined = normCatalogLabel(`${p.category ?? ''} ${p.subcategory ?? ''}`)
  const inCancelleria = category === 'cancelleria' || combined.startsWith('cancelleria')
  if (inCancelleria && (subcategory === 'pile' || combined.endsWith(' pile'))) return true
  if (inCancelleria && (subcategory === 'shopper in carta' || combined.includes('shopper in carta'))) {
    return true
  }
  if (
    inCancelleria &&
    (subcategory === 'shopper in plastica' || combined.includes('shopper in plastica'))
  ) {
    return true
  }
  if (isCartucceTonerLabel(category) || isCartucceTonerLabel(subcategory) || isCartucceTonerLabel(combined)) {
    return true
  }
  if (
    (category === 'macchine per ufficio' || combined.includes('macchine per ufficio')) &&
    (subcategory === 'verifica banconote' || combined.includes('verifica banconote'))
  ) {
    return true
  }
  return false
}

function applyPdfForcedLocalImage(p: OfficeProduct): OfficeProduct {
  const keys = new Set(productIdentityKeys(p))
  const name = normCatalogLabel(p.name)
  const hit = PDF_FORCED_LOCAL_IMAGES.find(
    (row) =>
      keys.has(row.sku) || row.nameNeedles.every((needle) => name.includes(needle)),
  )
  if (!hit) return p
  return { ...p, imageUrl: hit.image }
}

function productSku(p: OfficeProduct): string {
  return (p.producerCode || productCatalogKey(p) || p.id || '').trim()
}

function briefDescription(p: OfficeProduct): string {
  const raw = (p.subtitle?.trim() || p.description?.trim() || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!raw) return ''
  if (raw.length <= DESC_MAX_CHARS) return raw
  return `${raw.slice(0, DESC_MAX_CHARS - 1).trimEnd()}…`
}

function formatQuantityDiscountsNoPrice(p: OfficeProduct): string {
  const tiers = [...(p.quantityPriceTiers ?? [])]
    .filter(
      (t) =>
        Number.isFinite(t.minQuantity) &&
        t.minQuantity > 1 &&
        typeof t.unitPrice === 'number' &&
        Number.isFinite(t.unitPrice),
    )
    .sort((a, b) => a.minQuantity - b.minQuantity)

  if (!tiers.length) return ''

  const base =
    typeof p.price === 'number' && Number.isFinite(p.price) && p.price > 0
      ? p.price
      : null

  const parts = tiers.map((t) => {
    if (base && base > 0 && t.unitPrice < base) {
      const pct = Math.round((1 - t.unitPrice / base) * 100)
      if (pct > 0) return `da ${t.minQuantity} pz -${pct}%`
    }
    return `da ${t.minQuantity} pz`
  })

  return `Sconti q.ta: ${parts.join('; ')}`
}

function resolveProductImageUrl(p: OfficeProduct): string {
  const primary = (p.imageUrl ?? '').trim()
  const galleryFirst =
    (p.imageGalleryUrls ?? []).map((u) => u.trim()).find(Boolean) ?? ''
  const locals = localImageCandidatesForProduct(p)
  // Preferisci sempre asset locali del sito, poi gallery, poi remoto
  const raw =
    locals.find((u) => isSiteLocalPath(u)) ||
    (primary && isSiteLocalPath(primary) ? primary : '') ||
    galleryFirst ||
    primary ||
    locals[0] ||
    ''
  if (!raw) return ''
  return withOfficeImageCacheBust(raw, OFFICE_CATALOG_DATA_REVISION)
}

/** Prova più candidati (locale prima, remoto dopo) finché uno non carica. */
async function loadProductImageDataUrl(p: OfficeProduct): Promise<string | null> {
  const tried = new Set<string>()
  const queue: string[] = []
  for (const c of [
    ...localImageCandidatesForProduct(p),
    (p.imageUrl ?? '').trim(),
    ...((p.imageGalleryUrls ?? []).map((u) => u.trim())),
  ]) {
    if (!c || tried.has(c)) continue
    tried.add(c)
    queue.push(c)
  }
  // Locali same-origin per primi
  queue.sort((a, b) => Number(isSiteLocalPath(b)) - Number(isSiteLocalPath(a)))

  for (const url of queue) {
    const data = await loadImageDataUrl(url, {
      maxSide: 420,
      quality: 0.8,
      timeoutMs: isSiteLocalPath(url) ? 8000 : 6000,
    })
    if (data) return data
  }
  return null
}

function absoluteImageUrl(url: string, originOverride?: string): string {
  const u = url.trim()
  if (!u) return ''
  if (/^https?:\/\//i.test(u)) return u
  if (u.startsWith('//')) return `https:${u}`
  const origin =
    originOverride ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : SITE_ORIGIN)
  return new URL(u.startsWith('/') ? u : `/${u}`, origin).href
}

function loadImageDataUrl(
  url: string,
  opts?: { timeoutMs?: number; maxSide?: number; quality?: number },
): Promise<string | null> {
  const timeoutMs = opts?.timeoutMs ?? 10000
  const maxSide = opts?.maxSide ?? 480
  const quality = opts?.quality ?? 0.82
  const candidates = [
    absoluteImageUrl(url),
    absoluteImageUrl(url, SITE_ORIGIN),
  ].filter((v, i, arr) => v && arr.indexOf(v) === i)

  if (!candidates.length) return Promise.resolve(null)

  const tryOne = (src: string) =>
    new Promise<string | null>((resolve) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      const timer = window.setTimeout(() => {
        img.src = ''
        resolve(null)
      }, timeoutMs)

      img.onload = () => {
        window.clearTimeout(timer)
        try {
          const nw = img.naturalWidth || maxSide
          const nh = img.naturalHeight || maxSide
          const scale = Math.min(1, maxSide / Math.max(nw, nh))
          const w = Math.max(1, Math.round(nw * scale))
          const h = Math.max(1, Math.round(nh * scale))
          const canvas = document.createElement('canvas')
          canvas.width = w
          canvas.height = h
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            resolve(null)
            return
          }
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, w, h)
          ctx.drawImage(img, 0, 0, w, h)
          resolve(canvas.toDataURL('image/jpeg', quality))
        } catch {
          resolve(null)
        }
      }
      img.onerror = () => {
        window.clearTimeout(timer)
        resolve(null)
      }
      img.src = src
    })

  return (async () => {
    for (const src of candidates) {
      const data = await tryOne(src)
      if (data) return data
    }
    return null
  })()
}

function dedupeProducts(list: OfficeProduct[]): OfficeProduct[] {
  const byKey = new Map<string, OfficeProduct>()
  for (const p of list) {
    const key = productCatalogKey(p) || String(p.id)
    if (!key || byKey.has(key)) continue
    byKey.set(key, p)
  }
  return Array.from(byKey.values())
}

function groupIntoSections(products: OfficeProduct[]): CatalogSection[] {
  const map = new Map<string, CatalogSection>()
  const order: string[] = []
  for (const p of products) {
    const category = (p.category ?? 'Altro').trim() || 'Altro'
    const subcategory = (p.subcategory ?? '').trim()
    const key = `${category}\0${subcategory}`
    let section = map.get(key)
    if (!section) {
      section = { category, subcategory, products: [] }
      map.set(key, section)
      order.push(key)
    }
    section.products.push(p)
  }
  return order.map((k) => map.get(k)!)
}

function planProductPages(sections: CatalogSection[]): CatalogPagePlan[] {
  const pages: CatalogPagePlan[] = []
  const usedIntros = new Set<string>()
  let printed = 4
  for (const section of sections) {
    const intro = PDF_SECTION_INTROS.find(
      (item) => !usedIntros.has(item.id) && item.match(section.category, section.subcategory),
    )
    if (intro) {
      usedIntros.add(intro.id)
      pages.push({
        kind: 'intro',
        printedPage: printed,
        sectionKey: `${section.category}\0${section.subcategory}`,
        imagePath: intro.imagePath,
        label: intro.label,
      })
      printed += 1
    }

    let offset = 0
    let firstOfSection = true
    while (offset < section.products.length) {
      const chunk = section.products.slice(offset, offset + PRODUCTS_PER_PAGE)
      pages.push({
        kind: 'products',
        category: section.category,
        subcategory: section.subcategory,
        showSectionHeader: firstOfSection,
        products: chunk,
        printedPage: printed,
      })
      printed += 1
      firstOfSection = false
      offset += PRODUCTS_PER_PAGE
    }
  }
  const plannedIntros = pages.filter((p) => p.kind === 'intro')
  const missedIntros = PDF_SECTION_INTROS.filter((item) => !usedIntros.has(item.id))
  console.info(
    `[catalog-pdf] pagine presentazione abbinate: ${plannedIntros.length}/${PDF_SECTION_INTROS.length}`,
    plannedIntros.map((p) =>
      p.kind === 'intro' ? `p.${p.printedPage} ${p.label} ← ${p.imagePath}` : '',
    ),
  )
  if (missedIntros.length) {
    console.warn(
      '[catalog-pdf] pagine presentazione NON abbinate (nessuna sezione con quel nome):',
      missedIntros.map((item) => `${item.id} (${item.imagePath})`),
    )
  }
  return pages
}

function logPdfSectionPairs(stage: string, products: readonly OfficeProduct[]) {
  const pairs = new Map<string, number>()
  for (const p of products) {
    const key = `${p.category ?? ''} | ${p.subcategory ?? ''}`
    pairs.set(key, (pairs.get(key) ?? 0) + 1)
  }
  console.info(
    `[catalog-pdf] ${stage}: ${products.length} articoli, ${pairs.size} coppie (category | subcategory)`,
  )
  for (const [pair, count] of [...pairs.entries()].sort((a, b) => a[0].localeCompare(b[0], 'it'))) {
    console.info(`[catalog-pdf] sezione ${JSON.stringify(pair)} × ${count}`)
  }
}

function logPdfExcludedCodeProbe(products: readonly OfficeProduct[]) {
  for (const code of PDF_EXCLUDED_PRODUCT_KEYS) {
    const hits = products.filter((p) => productIdentityKeys(p).includes(code))
    if (!hits.length) {
      console.info(
        `[catalog-pdf] codice ${code}: nessun match su id / producerCode(sku) / parentSku / catalogKey`,
      )
      continue
    }
    for (const p of hits) {
      console.info(
        `[catalog-pdf] codice ${code}: id=${JSON.stringify(p.id)} producerCode=${JSON.stringify(p.producerCode)} parentSku=${JSON.stringify(p.parentSku ?? '')} category=${JSON.stringify(p.category)} subcategory=${JSON.stringify(p.subcategory ?? '')} name=${JSON.stringify(p.name)}`,
      )
    }
  }
}

/** Carica catalogo shop escludendo Astro Medical / GIMA e Modulistica. */
export async function loadOfficeCatalogProductsForPdf(): Promise<OfficeProduct[]> {
  const remote = await fetchOfficeProductsFromSupabase(null, null)
  const injected = getInjectedLocalCatalogProducts()
  const merged = dedupeProducts([...remote, ...injected])
  const beforePdfRules = merged
    .filter(isGeneralOfficeShopCatalogProduct)
    .filter((p) => !isModulisticaProduct(p))
    .filter((p) => Boolean(p.name?.trim()))
  console.info('[catalog-pdf] generatore: src/lib/officeCatalogPdf.ts → downloadOfficeCatalogPdf → loadOfficeCatalogProductsForPdf')
  logPdfSectionPairs('PRIMA delle esclusioni PDF', beforePdfRules)
  logPdfExcludedCodeProbe(beforePdfRules)
  const excluded = beforePdfRules.filter(isExcludedFromOfficeCatalogPdf)
  console.info(
    `[catalog-pdf] esclusi solo dal PDF: ${excluded.length} articoli`,
    excluded.map((p) => `${productSku(p)} | ${p.category} | ${p.subcategory ?? ''}`),
  )
  return beforePdfRules
    .filter((p) => !isExcludedFromOfficeCatalogPdf(p))
    .map(enrichProductWithLocalImage)
    .map(applyPdfForcedLocalImage)
    .sort((a, b) => {
      const ca = `${a.category ?? ''} ${a.subcategory ?? ''}`.localeCompare(
        `${b.category ?? ''} ${b.subcategory ?? ''}`,
        'it',
      )
      if (ca !== 0) return ca
      return a.name.localeCompare(b.name, 'it')
    })
}

function drawFullPageImage(
  doc: jsPDF,
  dataUrl: string | null,
  pageW: number,
  pageH: number,
) {
  if (dataUrl) {
    try {
      doc.addImage(dataUrl, 'JPEG', 0, 0, pageW, pageH)
      return
    } catch {
      /* fallback */
    }
  }
  doc.setFillColor(15, 23, 42)
  doc.rect(0, 0, pageW, pageH, 'F')
}

function drawInternalHeader(
  doc: jsPDF,
  logoDataUrl: string | null,
  m: PageMargins,
  pageW: number,
) {
  const logoH = 10
  const logoW = 22
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'JPEG', m.left, 6, logoW, logoH)
    } catch {
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.setTextColor(200, 16, 46)
      doc.text(SITE_BRAND_NAME, m.left, 12)
    }
  } else {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(200, 16, 46)
    doc.text(SITE_BRAND_NAME, m.left, 12)
  }
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(m.left, 18, pageW - m.right, 18)
}

function drawInternalFooter(
  doc: jsPDF,
  pageW: number,
  pageH: number,
  m: PageMargins,
  pageLabel: string,
) {
  const footerY = pageH - 8
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(m.left, pageH - 14, pageW - m.right, pageH - 14)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.setTextColor(200, 16, 46)
  const url = SITE_URL_DISPLAY
  doc.text(url, m.left, footerY)
  const urlW = doc.getTextWidth(url)
  doc.link(m.left, footerY - 4, urlW, 6, { url: SITE_URL_HREF })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(71, 85, 105)
  doc.text(pageLabel, pageW - m.right, footerY, { align: 'right' })
}

function buildIndexRows(
  sections: CatalogSection[],
  pagePlans: CatalogPagePlan[],
): IndexRow[] {
  const firstPageByKey = new Map<string, number>()
  for (const plan of pagePlans) {
    if (plan.kind === 'intro') {
      if (!firstPageByKey.has(plan.sectionKey)) {
        firstPageByKey.set(plan.sectionKey, plan.printedPage)
      }
      continue
    }
    const key = `${plan.category}\0${plan.subcategory}`
    if (!firstPageByKey.has(key)) firstPageByKey.set(key, plan.printedPage)
  }

  const rows: IndexRow[] = []
  for (const section of sections) {
    const key = `${section.category}\0${section.subcategory}`
    const page = firstPageByKey.get(key) ?? 4
    const lastCat = [...rows].reverse().find((r) => r.kind === 'category') as
      | { kind: 'category'; label: string }
      | undefined
    if (!lastCat || lastCat.label !== section.category) {
      rows.push({ kind: 'category', label: section.category })
    }
    rows.push({
      kind: 'sub',
      label: section.subcategory || 'Tutti i prodotti',
      page,
    })
  }
  return rows
}

/** Spezza l’indice a metà altezza stimata (progetto unico su doppia facciata). */
function splitIndexBalanced(rows: IndexRow[]): [IndexRow[], IndexRow[]] {
  if (rows.length <= 1) return [rows, []]
  const weights = rows.map((r) => (r.kind === 'category' ? 8 : 5.5))
  const total = weights.reduce((a, b) => a + b, 0)
  const target = total / 2
  let acc = 0
  let split = Math.ceil(rows.length / 2)
  for (let i = 0; i < rows.length; i++) {
    const next = acc + weights[i]!
    if (next >= target && i > 0) {
      split = i
      // Evita di lasciare un titolo categoria isolato in fondo a pagina 2
      if (rows[i - 1]?.kind === 'category') split = i - 1
      break
    }
    acc = next
  }
  if (split < 1) split = 1
  if (split >= rows.length) split = rows.length - 1
  return [rows.slice(0, split), rows.slice(split)]
}

function drawIndexColumnContent(
  doc: jsPDF,
  rows: IndexRow[],
  colX: number,
  colW: number,
  startY: number,
  lineHCat: number,
  lineHSub: number,
) {
  let y = startY
  for (const row of rows) {
    if (row.kind === 'category') {
      y += 1.5
      doc.setFillColor(200, 16, 46)
      doc.roundedRect(colX, y - 4, colW, 6.2, 1, 1, 'F')
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(8.5)
      doc.setTextColor(255, 255, 255)
      const catLabel = doc.splitTextToSize(row.label.toUpperCase(), colW - 4)[0] as string
      doc.text(catLabel, colX + 2, y)
      y += lineHCat
    } else {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      doc.setTextColor(51, 65, 85)
      const pageStr = String(row.page)
      doc.setFont('helvetica', 'bold')
      const pageWText = doc.getTextWidth(pageStr)
      const labelMax = colW - pageWText - 6
      doc.setFont('helvetica', 'normal')
      const label = doc.splitTextToSize(row.label, labelMax)[0] as string
      doc.text(label, colX + 2, y)
      const labelW = doc.getTextWidth(label)
      const dotsStart = colX + 2 + labelW + 1.2
      const dotsEnd = colX + colW - pageWText - 1
      if (dotsEnd > dotsStart + 2) {
        doc.setTextColor(148, 163, 184)
        for (let dx = dotsStart; dx < dotsEnd; dx += 1.5) {
          doc.text('.', dx, y)
        }
      }
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(15, 23, 42)
      doc.text(pageStr, colX + colW, y, { align: 'right' })
      y += lineHSub
    }
  }
}

/**
 * Indice come unico progetto su pagine 2 (sinistra) e 3 (destra).
 * Contenuto bilanciato a metà; 2 colonne per pagina.
 */
function drawIndexSpread(
  doc: jsPDF,
  sections: CatalogSection[],
  pagePlans: CatalogPagePlan[],
  logoDataUrl: string | null,
  pageW: number,
  pageH: number,
) {
  const rows = buildIndexRows(sections, pagePlans)
  const [leftRows, rightRows] = splitIndexBalanced(rows)

  const lineHCat = 7
  const lineHSub = 5.2
  const colGap = 6

  for (let pi = 0; pi < 2; pi++) {
    const printedPage = pi + 2
    const m = marginsForPrintedPage(printedPage)
    const contentW = pageW - m.left - m.right
    const pageRows = pi === 0 ? leftRows : rightRows

    doc.addPage()
    doc.setFillColor(255, 255, 255)
    doc.rect(0, 0, pageW, pageH, 'F')
    drawInternalHeader(doc, logoDataUrl, m, pageW)

    // Titolo unico dello spread: pagina 2 a sinistra, pagina 3 completa il senso
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(16)
    doc.setTextColor(15, 23, 42)
    if (pi === 0) {
      doc.text('Indice generale', m.left, 26)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      doc.setTextColor(100, 116, 139)
      doc.text('Apertura fronte-retro · pagine 2–3', m.left, 31)
    } else {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(100, 116, 139)
      doc.text('Indice generale', m.left, 26)
    }

    const colW = (contentW - colGap) / 2
    const startY = 36
    // Due colonne nella pagina; bilanciamento interno per altezza
    const mid = Math.ceil(pageRows.length / 2)
    const cols = [pageRows.slice(0, mid), pageRows.slice(mid)]
    for (let c = 0; c < 2; c++) {
      const colX = m.left + c * (colW + colGap)
      drawIndexColumnContent(
        doc,
        cols[c] ?? [],
        colX,
        colW,
        startY,
        lineHCat,
        lineHSub,
      )
    }

    drawInternalFooter(doc, pageW, pageH, m, String(printedPage))
  }
}

function drawNotesPage(
  doc: jsPDF,
  logoDataUrl: string | null,
  pageW: number,
  pageH: number,
  printedPage: number,
) {
  const m = marginsForPrintedPage(printedPage)
  doc.addPage()
  doc.setFillColor(255, 255, 255)
  doc.rect(0, 0, pageW, pageH, 'F')
  drawInternalHeader(doc, logoDataUrl, m, pageW)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.setTextColor(15, 23, 42)
  doc.text('Note', m.left, 36)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(71, 85, 105)
  const noteLines = doc.splitTextToSize(
    'Spazio per annotazioni e richieste di preventivo. Contattaci per quantità, personalizzazioni e disponibilità.',
    pageW - m.left - m.right,
  ) as string[]
  doc.text(noteLines, m.left, 46)

  // Riquadro linee note
  doc.setDrawColor(226, 232, 240)
  let y = 58
  const bottom = pageH - 48
  while (y < bottom) {
    doc.line(m.left, y, pageW - m.right, y)
    y += 8
  }

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(15, 23, 42)
  doc.text(COMPANY_TRADE_NAME, m.left, pageH - 40)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(71, 85, 105)
  doc.text(`Mantova: ${COMPANY_ADDRESS_MANTOVA}`, m.left, pageH - 34)
  doc.text(`Tel. ${COMPANY_LANDLINE_DISPLAY}  ·  WhatsApp ${COMPANY_MOBILE_DISPLAY}`, m.left, pageH - 29)
  doc.text(`Porto Mantovano: ${COMPANY_ADDRESS_PORTO}`, m.left, pageH - 24)
  doc.text(`Email ${COMPANY_EMAIL}  ·  ${SITE_URL_DISPLAY}`, m.left, pageH - 19)

  drawInternalFooter(doc, pageW, pageH, m, String(printedPage))
}

function drawProductCard(
  doc: jsPDF,
  p: OfficeProduct,
  imgData: string | null,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  doc.setDrawColor(226, 232, 240)
  doc.setFillColor(255, 255, 255)
  doc.roundedRect(x, y, w, h, 1.5, 1.5, 'FD')

  const pad = 2.2
  let textX = x + pad
  let textW = w - pad * 2
  const textTop = y + pad + 3.1
  const textBottom = y + h - pad - 0.4

  // Immagine a sinistra, testo a destra: le schede basse restano leggibili.
  if (imgData) {
    const imgBox = Math.min(22, Math.max(16, h - pad * 2))
    const imgX = x + pad
    const imgY = y + (h - imgBox) / 2
    try {
      doc.addImage(imgData, 'JPEG', imgX, imgY, imgBox, imgBox)
      textX = imgX + imgBox + 2.1
      textW = Math.max(20, x + w - pad - textX)
    } catch {
      textX = x + pad
      textW = w - pad * 2
    }
  }

  const sku = productSku(p)
  const description = briefDescription(p)
  const qty = formatQuantityDiscountsNoPrice(p)
  const qtyText = qty ? qty.toLocaleUpperCase('it-IT') : ''

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(CARD_QTY_PT)
  const qtyLineH = 4.15
  const qLines = qtyText ? (doc.splitTextToSize(qtyText, textW) as string[]) : []
  const qtyBlock = qLines.length * qtyLineH

  let ty = textTop

  if (sku) {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7)
    doc.setTextColor(200, 16, 46)
    const skuLines = doc.splitTextToSize(`Cod. ${sku}`, textW) as string[]
    const skuShow = skuLines.slice(0, Math.min(2, skuLines.length))
    doc.text(skuShow, textX, ty)
    ty += skuShow.length * 3.15 + 0.4
  }

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  doc.setTextColor(15, 23, 42)
  const nameLines = doc.splitTextToSize(p.name.trim(), textW) as string[]
  const nameLineH = 3.2
  const nameRoom = Math.max(0, textBottom - qtyBlock - 1.4 - ty)
  const maxName = Math.min(2, nameLines.length, Math.max(0, Math.floor(nameRoom / nameLineH)))
  if (maxName > 0) {
    doc.text(nameLines.slice(0, maxName), textX, ty)
    ty += maxName * nameLineH + 0.7
  }

  if (description && qtyBlock + 1.4 < textBottom - ty) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(CARD_BODY_PT)
    doc.setTextColor(71, 85, 105)
    const descLines = doc.splitTextToSize(description, textW) as string[]
    const descLineH = 2.85
    const room = Math.max(0, textBottom - qtyBlock - 1.2 - ty)
    const maxDesc = Math.min(imgData ? 2 : 3, descLines.length, Math.floor(room / descLineH))
    if (maxDesc > 0) {
      doc.text(descLines.slice(0, maxDesc), textX, ty)
      ty += maxDesc * descLineH
    }
  }

  if (qLines.length) {
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(CARD_QTY_PT)
    doc.setTextColor(200, 16, 46)
    let qtyY = ty + 1.3
    const blockBottom = qtyY + (qLines.length - 1) * qtyLineH
    if (blockBottom > textBottom) qtyY = Math.max(ty + 0.4, textBottom - (qLines.length - 1) * qtyLineH)
    doc.text(qLines, textX, qtyY)
  }
}

function buildPageSequence(
  pagePlans: CatalogPagePlan[],
  insertedNotes: boolean,
  backCoverPage: number,
): CatalogPdfPageEntry[] {
  const seq: CatalogPdfPageEntry[] = [
    { page: 1, role: 'cover', label: 'Copertina' },
    { page: 2, role: 'index', label: 'Indice generale (sinistra / verso copertina)' },
    { page: 3, role: 'index', label: 'Indice generale (destra)' },
  ]
  for (const plan of pagePlans) {
    if (plan.kind === 'intro') {
      seq.push({ page: plan.printedPage, role: 'intro', label: plan.label })
      continue
    }
    seq.push({
      page: plan.printedPage,
      role: 'products',
      label: plan.subcategory
        ? `${plan.category} · ${plan.subcategory}`
        : plan.category,
    })
  }
  if (insertedNotes) {
    seq.push({
      page: backCoverPage - 1,
      role: 'notes',
      label: 'Note / chiusura (allineamento fronte-retro)',
    })
  }
  seq.push({
    page: backCoverPage,
    role: 'back-cover',
    label: 'Retrocopertina (facciata esterna)',
  })
  return seq
}

export async function generateOfficeCatalogPdf(
  products: readonly OfficeProduct[],
  opts?: { onProgress?: (p: OfficeCatalogPdfProgress) => void },
): Promise<{
  blob: Blob
  missingImages: CatalogPdfMissingImage[]
  imagesLoaded: number
  imagesMissing: number
  pageCount: number
  pageSequence: CatalogPdfPageEntry[]
}> {
  const list = [...products]
  const total = list.length
  const sections = groupIntoSections(list)
  const pagePlans = planProductPages(sections)

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageW = doc.internal.pageSize.getWidth()
  const pageH = doc.internal.pageSize.getHeight()

  opts?.onProgress?.({ phase: 'rendering', current: 0, total })

  const [coverImg, backImg, logoImg] = await Promise.all([
    loadImageDataUrl(ASSET.cover, { maxSide: 1600, quality: 0.9, timeoutMs: 15000 }),
    loadImageDataUrl(ASSET.backCover, { maxSide: 1600, quality: 0.9, timeoutMs: 15000 }),
    loadImageDataUrl(ASSET.logo, { maxSide: 600, quality: 0.92, timeoutMs: 10000 }),
  ])

  // —— 1 Copertina ——
  drawFullPageImage(doc, coverImg, pageW, pageH)

  // —— 2–3 Indice doppia facciata ——
  drawIndexSpread(doc, sections, pagePlans, logoImg, pageW, pageH)

  const missingImages: CatalogPdfMissingImage[] = []
  const missingKeys = new Set<string>()
  let imagesLoaded = 0
  let imagesMissing = 0

  // —— da 4 Prodotti e pagine di presentazione ——
  let renderedProducts = 0
  for (const plan of pagePlans) {
    if (plan.kind === 'intro') {
      doc.addPage()
      const introImg = await loadImageDataUrl(plan.imagePath, {
        maxSide: 1600,
        quality: 0.92,
        timeoutMs: 15000,
      })
      console.info(
        `[catalog-pdf] caricamento presentazione ${plan.imagePath}: ${introImg ? 'OK' : 'FALLITO'}`,
      )
      drawFullPageImage(doc, introImg, pageW, pageH)
      continue
    }

    const m = marginsForPrintedPage(plan.printedPage)
    const contentW = pageW - m.left - m.right

    doc.addPage()
    doc.setFillColor(255, 255, 255)
    doc.rect(0, 0, pageW, pageH, 'F')
    drawInternalHeader(doc, logoImg, m, pageW)

    let contentTop = 22
    if (plan.showSectionHeader) {
      doc.setFillColor(15, 23, 42)
      doc.roundedRect(m.left, contentTop, contentW, 8, 1.2, 1.2, 'F')
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9)
      doc.setTextColor(255, 255, 255)
      const titleRaw = plan.subcategory
        ? `${plan.category}  ·  ${plan.subcategory}`
        : plan.category
      const title = (doc.splitTextToSize(titleRaw, contentW - 6) as string[])[0] ?? titleRaw
      doc.text(title, m.left + 2.5, contentTop + 5.4)
      contentTop += 10.5
    }

    const gridBottom = pageH - m.bottom - 2
    const gridH = gridBottom - contentTop
    const gapX = 3.5
    const gapY = 2.6
    const cardW = (contentW - gapX * (COLS - 1)) / COLS
    const cardH = (gridH - gapY * (ROWS - 1)) / ROWS

    const images = await Promise.all(plan.products.map((p) => loadProductImageDataUrl(p)))

    for (let i = 0; i < plan.products.length; i++) {
      const p = plan.products[i]!
      const img = images[i]
      const col = i % COLS
      const row = Math.floor(i / COLS)
      const x = m.left + col * (cardW + gapX)
      const y = contentTop + row * (cardH + gapY)

      if (img) {
        imagesLoaded += 1
      } else {
        imagesMissing += 1
        const sku = productSku(p) || p.id
        const key = sku || p.name
        if (!missingKeys.has(key)) {
          missingKeys.add(key)
          missingImages.push({
            sku,
            name: p.name.trim(),
            category: p.category ?? '',
            subcategory: p.subcategory ?? '',
            imageUrl: resolveProductImageUrl(p) || '(vuoto)',
          })
        }
      }

      drawProductCard(doc, p, img, x, y, cardW, cardH)
      renderedProducts += 1
    }

    opts?.onProgress?.({
      phase: 'rendering',
      current: Math.min(renderedProducts, total),
      total,
    })

    drawInternalFooter(doc, pageW, pageH, m, String(plan.printedPage))
  }

  const lastProductPage = pagePlans.at(-1)?.printedPage ?? 3
  // Se i prodotti finiscono su pagina pari, la retrocopertina cadrebbe su dispari → pagina Note
  const needNotes = lastProductPage % 2 === 0
  let backCoverPage = lastProductPage + 1
  if (needNotes) {
    drawNotesPage(doc, logoImg, pageW, pageH, lastProductPage + 1)
    backCoverPage = lastProductPage + 2
  }

  // —— Retrocopertina (sempre pagina pari) ——
  doc.addPage()
  drawFullPageImage(doc, backImg, pageW, pageH)

  const pageCount = backCoverPage
  if (pageCount % 2 !== 0) {
    throw new Error(
      `Catalogo PDF: numero pagine non pari (${pageCount}). Controllare l’impaginazione fronte-retro.`,
    )
  }

  const pageSequence = buildPageSequence(pagePlans, needNotes, backCoverPage)

  opts?.onProgress?.({ phase: 'done', current: total, total })
  return {
    blob: doc.output('blob'),
    missingImages,
    imagesLoaded,
    imagesMissing,
    pageCount,
    pageSequence,
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export async function logOfficeCatalogPdfPlan(): Promise<OfficeProduct[]> {
  const products = await loadOfficeCatalogProductsForPdf()
  logPdfSectionPairs('DOPO esclusioni PDF (quello che viene impaginato)', products)
  planProductPages(groupIntoSections(products))
  return products
}

export async function downloadOfficeCatalogPdf(
  onProgress?: (p: OfficeCatalogPdfProgress) => void,
): Promise<DownloadOfficeCatalogPdfResult> {
  onProgress?.({ phase: 'loading', current: 0, total: 0 })
  const products = await loadOfficeCatalogProductsForPdf()
  if (!products.length) {
    throw new Error('Nessun prodotto disponibile per il catalogo PDF.')
  }
  onProgress?.({ phase: 'rendering', current: 0, total: products.length })
  const { blob, missingImages, imagesLoaded, imagesMissing, pageCount, pageSequence } =
    await generateOfficeCatalogPdf(products, { onProgress })
  const stamp = new Date().toISOString().slice(0, 10)
  downloadBlob(blob, `astro-forniture-catalogo-ufficio-${stamp}.pdf`)
  console.info(`[catalog-pdf] Pagine totali: ${pageCount} (pari=${pageCount % 2 === 0})`)
  console.info(
    `[catalog-pdf] Immagini OK: ${imagesLoaded}/${products.length} — da associare: ${imagesMissing}`,
  )
  console.info(
    '[catalog-pdf] Sequenza pagine:',
    pageSequence.map((p) => `${p.page}: ${p.label}`).join(' | '),
  )
  if (missingImages.length) {
    console.warn(
      `[catalog-pdf] ${missingImages.length} articoli senza immagine:`,
      missingImages,
    )
  }
  return {
    count: products.length,
    missingImages,
    imagesLoaded,
    imagesMissing,
    pageCount,
    pageSequence,
  }
}
