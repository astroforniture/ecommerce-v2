/**
 * Scarica gli URL esterni di verifica-immagini-catalogo.csv
 * in public/images/catalogo-import/<SKU>.jpg
 * e aggiorna src/data/publicCatalogImageIndex.json (byStem).
 *
 * Uso: node scripts/download-catalogo-import.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const csvPath = path.join(root, 'verifica-immagini-catalogo.csv')
const outDir = path.join(root, 'public', 'images', 'catalogo-import')
const indexPath = path.join(root, 'src', 'data', 'publicCatalogImageIndex.json')
const reportPath = path.join(root, 'scripts', 'catalogo-import-download-report.json')

const CONCURRENCY = 6
const TIMEOUT_MS = 25_000

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim())
  const header = lines[0].split(';')
  const idx = Object.fromEntries(header.map((h, i) => [h.trim(), i]))
  const rows = []
  for (const line of lines.slice(1)) {
    const cols = line.split(';')
    const sku = (cols[idx.sku] ?? '').trim()
    const url = (cols[idx.image_raw] || cols[idx.resolved] || '').trim()
    if (!sku || !/^https?:\/\//i.test(url)) continue
    rows.push({ sku, url, name: (cols[idx.name] ?? '').trim() })
  }
  return rows
}

function safeSkuFile(sku) {
  const cleaned = sku.replace(/[\\/:*?"<>|]/g, '_').trim()
  return `${cleaned}.jpg`
}

async function downloadToBuffer(url) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'AstroFornitureCatalogImport/1.0',
        Accept: 'image/*,*/*;q=0.8',
      },
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const type = (res.headers.get('content-type') || '').toLowerCase()
    if (type && !type.includes('image') && !type.includes('octet-stream') && !type.includes('binary')) {
      throw new Error(`content-type ${type.split(';')[0]}`)
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.length < 400) throw new Error(`file troppo piccolo (${buf.length} byte)`)
    return buf
  } finally {
    clearTimeout(timer)
  }
}

async function mapPool(items, limit, worker) {
  const ret = new Array(items.length)
  let next = 0
  async function run() {
    while (next < items.length) {
      const i = next++
      ret[i] = await worker(items[i], i)
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()))
  return ret
}

async function main() {
  const rows = parseCsv(readFileSync(csvPath, 'utf8'))
  mkdirSync(outDir, { recursive: true })

  const byUrl = new Map()
  for (const row of rows) {
    if (!byUrl.has(row.url)) byUrl.set(row.url, [])
    byUrl.get(row.url).push(row)
  }

  console.log(`Righe CSV con URL esterno: ${rows.length}`)
  console.log(`URL unici da scaricare: ${byUrl.size}`)

  const urlList = [...byUrl.keys()]
  let done = 0
  const urlResult = await mapPool(urlList, CONCURRENCY, async (url) => {
    try {
      const buf = await downloadToBuffer(url)
      done += 1
      if (done % 25 === 0 || done === urlList.length) {
        console.log(`  scaricati ${done}/${urlList.length} URL`)
      }
      return { url, ok: true, buf }
    } catch (err) {
      done += 1
      const message = err?.name === 'AbortError' ? 'timeout' : err?.message || String(err)
      console.error(`  ERRORE ${url} — ${message}`)
      return { url, ok: false, error: message }
    }
  })

  const failures = []
  const written = []

  for (const result of urlResult) {
    const targets = byUrl.get(result.url) ?? []
    if (!result.ok) {
      for (const row of targets) {
        failures.push({ sku: row.sku, url: result.url, error: result.error, name: row.name })
      }
      continue
    }
    for (const row of targets) {
      const filename = safeSkuFile(row.sku)
      const dest = path.join(outDir, filename)
      try {
        writeFileSync(dest, result.buf)
        written.push({
          sku: row.sku,
          file: `/images/catalogo-import/${filename}`,
          url: result.url,
          bytes: result.buf.length,
        })
      } catch (err) {
        failures.push({
          sku: row.sku,
          url: result.url,
          error: `scrittura: ${err?.message || err}`,
          name: row.name,
        })
      }
    }
  }

  const index = JSON.parse(readFileSync(indexPath, 'utf8'))
  if (!index.byStem || typeof index.byStem !== 'object') index.byStem = {}
  if (!Array.isArray(index.files)) index.files = []

  const fileSet = new Set(index.files)
  for (const item of written) {
    index.byStem[item.sku.toLowerCase()] = item.file
    fileSet.add(item.file)
  }
  index.files = [...fileSet].sort((a, b) => a.localeCompare(b))
  index.count = Object.keys(index.byStem).length
  index.catalogoImport = {
    generatedAt: new Date().toISOString(),
    sourceCsv: 'verifica-immagini-catalogo.csv',
    written: written.length,
    failed: failures.length,
  }
  writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8')

  const uniqueFailedUrls = [...new Map(failures.map((f) => [f.url, f])).values()]
  const report = {
    csvRows: rows.length,
    uniqueUrls: byUrl.size,
    filesWritten: written.length,
    rowsFailed: failures.length,
    uniqueFailedUrls: uniqueFailedUrls.map((f) => ({ url: f.url, error: f.error, skus: failures.filter((x) => x.url === f.url).map((x) => x.sku) })),
  }
  writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8')

  console.log('---')
  console.log(`File scritti: ${written.length}`)
  console.log(`Righe in errore: ${failures.length}`)
  console.log(`URL unici in errore: ${uniqueFailedUrls.length}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
