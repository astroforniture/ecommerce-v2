import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { logOfficeCatalogPdfPlan } from '../src/lib/officeCatalogPdf'

const files = [
  'public/images/catalog/presentazioni/agende-intempo-2027.jpg',
  'public/images/catalog/presentazioni/archivio-ufficio.jpg',
  'public/images/catalog/presentazioni/cancelleria.jpg',
  'public/images/catalog/presentazioni/casse-pos.jpg',
  'public/images/catalog/presentazioni/distruggidocumenti.jpg',
  'public/images/catalog/presentazioni/etichettatrici.jpg',
  'public/images/catalog/presentazioni/igiene-sanitario.jpg',
  'public/images/catalog/presentazioni/dpi-professionale.jpg',
]

console.info('[catalog-pdf] file presentazione su disco:')
for (const rel of files) {
  const abs = path.resolve(rel)
  if (!existsSync(abs)) {
    console.info(`  MANCANTE ${rel}`)
    continue
  }
  const buf = readFileSync(abs)
  const kind =
    buf[0] === 0xff && buf[1] === 0xd8
      ? 'JPEG'
      : buf[0] === 0x89 && buf[1] === 0x50
        ? 'PNG'
        : `sconosciuto ${buf.subarray(0, 4).toString('hex')}`
  console.info(`  OK ${rel} ${kind} ${buf.length} byte`)
}

await logOfficeCatalogPdfPlan()
