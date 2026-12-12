import { BookOpen } from 'lucide-react'

/** Catalogo illustrativo pubblicato su Calaméo (non le schede tecniche di prodotto). */
export const OFFICE_CATALOG_CALAMEO_URL =
  'https://www.calameo.com/read/008360743c0976d2ff10d'

type Props = {
  /** Variante stile bottone. */
  variant?: 'header' | 'admin'
  className?: string
}

export function DownloadOfficeCatalogPdfButton({
  variant = 'header',
  className = '',
}: Props) {
  if (variant === 'admin') {
    return (
      <div className={className}>
        <a
          href={OFFICE_CATALOG_CALAMEO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          <BookOpen className="size-4" aria-hidden />
          Apri catalogo illustrativo
        </a>
        <p className="mt-2 text-xs text-slate-500">
          Si apre il catalogo illustrativo su Calaméo, in una nuova scheda.
        </p>
      </div>
    )
  }

  return (
    <a
      href={OFFICE_CATALOG_CALAMEO_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Apri il catalogo illustrativo su Calaméo"
      className={`inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:text-xs ${className}`}
    >
      <BookOpen className="size-3.5" aria-hidden />
      <span className="hidden sm:inline">Catalogo PDF</span>
      <span className="sm:hidden">PDF</span>
    </a>
  )
}
