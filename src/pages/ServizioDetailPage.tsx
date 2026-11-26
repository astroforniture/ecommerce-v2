import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Check, Mail } from 'lucide-react'

import {
  ServiceContactPanel,
  ServicePageChrome,
} from '../components/servizi/ServiceContactPanel'
import { getServizioPage, type ServizioSlug } from '../data/serviziCatalog'
import { setCanonical, setMetaName, setMetaProperty, SITE_ORIGIN, markSeoReady, clearSeoReady } from '../lib/siteSeo'

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

type Props = {
  /** Slug fisso quando la route è dichiarata esplicitamente (es. /servizi/vetrofanie). */
  slug?: ServizioSlug
}

export function ServizioDetailPage({ slug: slugProp }: Props = {}) {
  const { slug: slugParam = '' } = useParams<{ slug: string }>()
  const slug = (slugProp ?? slugParam).trim()
  const page = getServizioPage(slug)

  useEffect(() => {
    clearSeoReady()
    if (!page) return
    const title = `${page.h1} | Astro Forniture (asforniture.it)`
    const description =
      page.description?.trim() ||
      page.subtitle ||
      `${page.h1} — Astro Forniture / TuttUfficio Buffetti.`
    const canonical = `${SITE_ORIGIN}${page.path}`
    const ogImage = page.heroImageUrl
      ? `${SITE_ORIGIN}${page.heroImageUrl}`
      : `${SITE_ORIGIN}/logo.png`

    document.title = title
    setMetaName('description', description)
    setCanonical(canonical)
    setMetaProperty('og:title', title)
    setMetaProperty('og:description', description)
    setMetaProperty('og:url', canonical)
    setMetaProperty('og:type', 'website')
    setMetaProperty('og:image', ogImage)
    markSeoReady()
  }, [page])

  if (!page) {
    return <Navigate to="/" replace />
  }

  const isMailto = page.ctaHref.startsWith('mailto:')
  const isWhatsapp = page.ctaHref.includes('wa.me/')
  const isHttp = page.ctaHref.startsWith('http')

  return (
    <ServicePageChrome>
      <article
        className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        data-seo-page="servizio"
      >
        {page.heroImageUrl ? (
          <div className="relative min-h-[200px] sm:min-h-[260px] lg:min-h-[320px]">
            <img
              src={page.heroImageUrl}
              alt={page.heroImageAlt ?? page.h1}
              className="absolute inset-0 size-full object-cover object-center"
              decoding="async"
              fetchPriority="high"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/15 to-transparent"
              aria-hidden
            />
          </div>
        ) : null}

        <div className="p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
          {page.eyebrow ?? 'Servizi Astro Forniture'}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {page.h1}
        </h1>
        <p className="mt-3 max-w-3xl text-lg font-medium leading-snug text-slate-700 sm:text-xl">
          {page.subtitle}
        </p>
        {page.description ? (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">{page.description}</p>
        ) : null}

        {page.features && page.features.length > 0 ? (
          <section className="mt-8" aria-labelledby={`features-${page.slug}`}>
            <h2 id={`features-${page.slug}`} className="text-lg font-bold text-slate-900">
              {page.featureTitle ?? 'Caratteristiche'}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {page.features.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-[0.9375rem]"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-700" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {page.categories && page.categories.length > 0 ? (
          <section className="mt-8" aria-labelledby={`cats-${page.slug}`}>
            <h2 id={`cats-${page.slug}`} className="text-lg font-bold text-slate-900">
              {page.categoriesTitle ?? 'Categorie'}
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {page.categories.map((cat) => (
                <li
                  key={cat}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 text-sm font-semibold text-slate-800"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {page.processSteps && page.processSteps.length > 0 ? (
          <section className="mt-8" aria-labelledby={`process-${page.slug}`}>
            <h2 id={`process-${page.slug}`} className="text-lg font-bold text-slate-900">
              {page.processTitle ?? 'Come funziona'}
            </h2>
            <ol className="mt-4 space-y-3">
              {page.processSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {page.guideText ? (
          <section
            className="mt-8 rounded-2xl border border-sky-200/80 bg-sky-50/70 p-5"
            aria-labelledby={`guide-${page.slug}`}
          >
            <h2 id={`guide-${page.slug}`} className="text-base font-bold text-slate-900">
              {page.guideTitle ?? 'Guida'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[0.9375rem]">
              {page.guideText}
            </p>
          </section>
        ) : null}

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={page.ctaHref}
            {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-900"
          >
            {isMailto ? <Mail className="size-4 shrink-0" aria-hidden /> : null}
            {isWhatsapp ? <WhatsAppIcon className="size-4 shrink-0" /> : null}
            {page.ctaLabel}
          </a>
          {page.ctaPhoneDisplay ? (
            <a
              href={page.ctaHref}
              {...(isHttp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 underline-offset-2 hover:text-brand-800 hover:underline"
            >
              WhatsApp {page.ctaPhoneDisplay}
            </a>
          ) : null}
          {page.ctaSecondaryHref && page.ctaSecondaryLabel ? (
            page.ctaSecondaryHref.startsWith('/') ? (
              <Link
                to={page.ctaSecondaryHref}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-brand-400 hover:bg-brand-50"
              >
                {page.ctaSecondaryLabel}
              </Link>
            ) : (
              <a
                href={page.ctaSecondaryHref}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 transition hover:border-brand-400 hover:bg-brand-50"
              >
                {page.ctaSecondaryLabel}
              </a>
            )
          ) : null}
        </div>

        {page.afterCtaSection ? (
          <section
            className="mt-10 border-t border-slate-200 pt-9"
            aria-labelledby={`after-cta-${page.slug}`}
          >
            {page.afterCtaSection.title ? (
              <h2
                id={`after-cta-${page.slug}`}
                className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              >
                {page.afterCtaSection.title}
              </h2>
            ) : (
              <h2 id={`after-cta-${page.slug}`} className="sr-only">
                Roll-up classici
              </h2>
            )}
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60">
              <img
                src={page.afterCtaSection.imageUrl}
                alt={page.afterCtaSection.imageAlt}
                className="w-full object-contain object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
              {page.afterCtaSection.description}
            </p>
            {page.afterCtaSection.ctaHref && page.afterCtaSection.ctaLabel ? (
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={page.afterCtaSection.ctaHref}
                  {...(page.afterCtaSection.ctaHref.startsWith('http')
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-800 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-900"
                >
                  {page.afterCtaSection.ctaHref.includes('wa.me/') ? (
                    <WhatsAppIcon className="size-4 shrink-0" />
                  ) : null}
                  {page.afterCtaSection.ctaLabel}
                </a>
                {page.afterCtaSection.ctaPhoneDisplay ? (
                  <a
                    href={page.afterCtaSection.ctaHref}
                    {...(page.afterCtaSection.ctaHref.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 underline-offset-2 hover:text-brand-800 hover:underline"
                  >
                    WhatsApp {page.afterCtaSection.ctaPhoneDisplay}
                  </a>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        <ServiceContactPanel serviceLabel={page.navLabel} />
        </div>
      </article>
    </ServicePageChrome>
  )
}
