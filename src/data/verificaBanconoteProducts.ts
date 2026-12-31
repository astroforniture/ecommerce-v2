import type { OfficeProduct } from '../types/officeProduct'
import { macchineUfficioSubcategoryPath } from '../lib/macchineUfficioRoutes'

/** Sottocategoria Macchine per Ufficio — URL e etichetta UI */
export const MACCHINE_SUB_VERIFICA_BANCONOTE_SLUG = 'verifica-banconote'
export const MACCHINE_SUB_VERIFICA_BANCONOTE_LABEL = 'Verifica banconote'

export const VERIFICA_BANCONOTE_COVER_IMAGE_URL =
  'https://odmultimedia.eu/immagini/MD/77725.jpg'

export function macchineUfficioVerificaBanconoteListingPath(): string {
  return macchineUfficioSubcategoryPath(MACCHINE_SUB_VERIFICA_BANCONOTE_SLUG)
}

export const VERIFICA_BANCONOTE_OFFICE_ID_PREFIX = 'AF-VB-'

export type VerificaBanconoteCatalogItem = {
  sku: string
  title: string
  brand: string
  priceImponible: number
  imageUrl: string
  colorName?: string
  format?: string
  description: string
}

export const VERIFICA_BANCONOTE_CATALOG: readonly VerificaBanconoteCatalogItem[] = [
  {
    sku: '92216',
    title: 'Conta/verifica banconote multivalute HT 8913 - HolenBecky',
    brand: 'HolenBecky',
    priceImponible: 260,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/92216.jpg',
    format: 'Multivalute HT 8913',
    description:
      'Conta/verifica banconote HolenBecky HT 8913 multivalute. Dispositivo professionale per conteggio rapido e controlli anti-falsificazione (UV, MG, IR e/o TH secondo configurazione del lotto) su banconote di più valute. Ideale per retail, GDO, uffici contabili e punti cassa B2B ad alto volume: display chiaro, caricamento semplificato e allarmi in caso di sospetta contraffazione. Verificare sul prodotto l’elenco valute aggiornato e le modalità di calibrazione. Manutenzione: tenere i sensori puliti e usare solo banconote in buono stato per ridurre inceppamenti.',
  },
  {
    sku: '88305',
    title: 'Conta/verifica banconote HT 7.0 - nero - Holenbecky',
    brand: 'HolenBecky',
    priceImponible: 103.34,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/88305.jpg',
    colorName: 'nero',
    format: 'HT 7.0',
    description:
      'Conta-rileva banconote di ultima generazione dal design compatto ed essenziale, con apertura laterale del coperchio superiore e display retroilluminato blu ad alta leggibilità anche in scarsa luce. Le schede elettroniche di nuova generazione ottimizzano le prestazioni riducendo usura, consumi e manutenzione per una maggiore affidabilità nel tempo. Dotato di slot esterno per micro SD card che semplifica aggiornamenti e raccolta dati, oltre ad aggiornamento via cavo ad alta velocità. Disponibile nei colori bianco o nero.',
  },
  {
    sku: '88304',
    title: 'Conta/verifica banconote HT 7.0 - bianco - Holenbecky',
    brand: 'HolenBecky',
    priceImponible: 140,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/88304.jpg',
    colorName: 'bianco',
    format: 'HT 7.0',
    description:
      'Conta/verifica banconote HolenBecky HT 7.0, colore bianco. Stesse funzionalità del modello nero: conteggio e controlli anti-falso (UV/MG/IR ove presenti) in un formato da bancone. Ideale per ambienti dove il colore chiaro si integra meglio con l’arredo del punto vendita. Uso quotidiano in retail e uffici amministrativi. Seguire le istruzioni di alimentazione e spegnimento; aggiornare firmware se previsto dal produttore.',
  },
  {
    sku: '85875',
    title: 'Conta/verifica banconote Pixel S2 - 11,7 x 13,6 x 7,1 cm - nero - Iternet',
    brand: 'Iternet',
    priceImponible: 86.13,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/85875.jpg',
    colorName: 'nero',
    format: '11,7 × 13,6 × 7,1 cm',
    description:
      'Conta e verifica banconote Euro compatto dotato di 16 sensori a infrarossi e 2 testine magnetiche. Esegue controlli su inchiostro magnetico, infrarossi, immagine, filo di sicurezza, dimensioni (lunghezza e larghezza) e colore. Consente l’inserimento delle banconote in qualsiasi verso e orientamento, con allarme visivo e sonoro in caso di banconota sospetta. Report a display con quantità e taglio delle banconote verificate. Alimentazione a rete elettrica con predisposizione per batteria ricaricabile dedicata. Già aggiornato per le banconote in circolazione (per futuri aggiornamenti è disponibile il cavetto cod. 73179). Dimensioni: 11,7 × 13,6 × 7,1 cm.',
  },
  {
    sku: '77725',
    title: 'Conta/Verifica banconote HT2280 - 31,1 x 26,1 x 19,5 cm - nero - HolenBecky',
    brand: 'HolenBecky',
    priceImponible: 325,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/77725.jpg',
    colorName: 'nero',
    format: '31,1 × 26,1 × 19,5 cm',
    description:
      'Conta e rileva banconote a singola denominazione (Euro o USD selezionabili a display) con caricamento posteriore e pannello touch screen. Controlli su fibre riflettenti, inchiostro magnetico, infrarossi, spessore, larghezza e filo metallico. Supporta modalità SORT MODE (verifica e conteggio pezzi per singolo taglio) e ONLY COUNT MODE (conteggio semplice di banconote, buoni pasto, ticket e biglietti), segnalando automaticamente banconote sovrapposte, tagliate, incomplete o passaggi multipli. Funzioni: Batch (con ripartenza automatica alla rimozione del mazzo), Add e Cur (selezione valuta). Dotata di porte RS232 e USB, schede di memoria potenziate e slot micro SD per aggiornamenti. Già aggiornata per le banconote in circolazione (per aggiornamenti futuri: micro SD cod. 80961 o cavetto cod. 73178). Dimensioni: 31,1 × 26,1 × 19,5 cm.',
  },
  {
    sku: '90207',
    title: 'Conta banconote HT 2150 - Holenburg Iternet',
    brand: 'Iternet',
    priceImponible: 220,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/90207.jpg',
    format: 'HT 2150',
    description:
      'Conta banconote HT 2150 Holenburg / Iternet. Soluzione intermedia per conteggio affidabile in ambienti retail e uffici contabili: velocità di conteggio elevata e controlli di sicurezza (UV/MG/IR ove dichiarati) per individuare banconote non conformi. Adatta a punti cassa con flussi regolari e a riconciliazioni di fine giornata. Facile da operare anche da personale non tecnico. Verificare valute supportate e modalità ADD/BATCH sul manuale; tenere pulita la pista di alimentazione.',
  },
  {
    sku: '105536',
    title: 'Conta monete CM022 - 35,5 x 33 x 26,6 cm - nero - HolenBurg',
    brand: 'HolenBurg',
    priceImponible: 176.67,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/105536.jpg',
    colorName: 'nero',
    format: '35,5 × 33 × 26,6 cm',
    description:
      'Conta e dividi monete Euro a 8 cassetti con display LCD. I cassetti raccoglimonete sono sostituibili con 8 vaschette a tubo o convogliatore di monete. Funzioni integrate: Batch (imposta una quantità predefinita di monete e arresta il conteggio al raggiungimento), Report (visualizza a display i risultati suddivisi per taglio) e Print (stampa del report tramite stampante termica dedicata cod. 87185, optional). Dimensioni: 35,5 × 33 × 26,6 cm.',
  },
  {
    sku: '87067',
    title: 'Conta monete CM012 - 35,5 x 33 x 26,6 cm - nero - HolenBecky',
    brand: 'HolenBecky',
    priceImponible: 148.33,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/87067.jpg',
    colorName: 'nero',
    format: '35,5 × 33 × 26,6 cm',
    description:
      'Conta e dividi monete Euro a 8 cassetti, silenziosa, veloce e intuitiva. Funzioni principali: Batch (arresto automatico al raggiungimento della quantità impostata; in modalità conteggio libero si arresta tramite tasto START/STOP), Report (riepilogo a display dei conteggi per taglio) e Print (stampa del report su stampante termica dedicata cod. 87185). Dimensioni: 35,5 × 33 × 26,6 cm.',
  },
  {
    sku: '90290',
    title: 'Conta/verifica/valorizza banconote miste HT3000 - Holenburg Iternet',
    brand: 'Iternet',
    priceImponible: 688.34,
    imageUrl: 'https://odmultimedia.eu/immagini/MD/90290.jpg',
    format: '263 × 268 × 255 mm',
    description:
      'Conta e verifica banconote miste professionale a caricamento anteriore (avancarica), con sensori di immagine CIS (rosso e verde) e IR ad alta risoluzione e testina magnetica ad elevate prestazioni per il controllo del filo di sicurezza (prima e seconda generazione). La modalità MIX VALUTA gestisce banconote miste per taglio e valuta. Coperchio superiore ad apertura facilitata. Funzioni principali: Batch, Add (somma di conteggi consecutivi), Rep (dettaglio per taglio e valore) e Prt (stampa report e valorizzazione tramite stampante termica cod. 87185 / cod. 04860). Software aggiornabile. Alimentazione a rete elettrica (cavo incluso). Dimensioni: 263 × 268 × 255 mm.',
  },
] as const

export function buildVerificaBanconoteOfficeProducts(): OfficeProduct[] {
  return VERIFICA_BANCONOTE_CATALOG.map((row) => ({
    id: `${VERIFICA_BANCONOTE_OFFICE_ID_PREFIX}${row.sku}`,
    name: row.title,
    brand: row.brand,
    producerCode: row.sku,
    category: 'Macchine per Ufficio',
    subcategory: MACCHINE_SUB_VERIFICA_BANCONOTE_LABEL,
    mainFeatures: {},
    imageUrl: row.imageUrl,
    price: row.priceImponible,
    description: row.description,
    colorName: row.colorName,
    format: row.format,
  }))
}

export function isVerificaBanconoteOfficeProductId(id: string): boolean {
  return String(id ?? '').startsWith(VERIFICA_BANCONOTE_OFFICE_ID_PREFIX)
}

export function matchesVerificaBanconoteSubcategory(
  product: { subcategory?: string | null },
): boolean {
  const sub = (product.subcategory ?? '').trim()
  return (
    sub.localeCompare(MACCHINE_SUB_VERIFICA_BANCONOTE_LABEL, 'it', { sensitivity: 'base' }) === 0
  )
}
