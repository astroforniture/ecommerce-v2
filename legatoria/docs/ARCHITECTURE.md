# Astro Legatoria 2.0 — Architecture

## Stack target

| Layer | Scelta | Fase 1 |
|---|---|---|
| Framework | Next.js App Router + TypeScript | ✅ scaffold |
| UI | Tailwind CSS + componenti riusabili (`components/ui`) | ✅ |
| Motion | Framer Motion (`motion`) | ✅, rispetto `prefers-reduced-motion` |
| Hosting | Vercel (dev / test / prod separati) | scaffold only |
| DB / Auth / Storage | Supabase Postgres + Auth + Storage + RLS | **mock client** |
| Pagamenti | Stripe Checkout + webhooks | **mock** |
| Email | Resend | **mock** |
| Neon | Solo migrazione futura controllata | **non usato** |

## Layout monorepo (coesistenza)

```
ecommerce-v2/                 # repo esistente (Vite ecommerce)
├── legatoria/                # ← app Next.js Legatoria (root del prodotto 2.0)
│   ├── app/                  # App Router routes
│   ├── components/
│   ├── lib/                  # pricing, mocks, config types
│   ├── public/images/        # asset recuperati
│   ├── docs/                 # mirror docs
│   └── .env.example
├── docs/legatoria/           # mirror docs a livello repo
└── …                         # ecommerce esistente intatto
```

## Ambienti

| Env | Uso | Secret |
|---|---|---|
| `development` | locale (`npm run dev`) | mock / placeholder |
| `test` / preview | CI / Vercel preview | test keys |
| `production` | Vercel prod | secret reali (fuori Fase 1) |

Variabili: vedi `legatoria/.env.example` (solo nomi placeholder).

## Domini applicativi

```
app/
  (site)/          # layout marketing
    page.tsx                 /
    configura/               configuratore
    checkout/                checkout mock
    chi-siamo/
    contatti/
    termini-condizioni/
    privacy/
    cookie/
    restauro/                informativa + form (prezzi MISSING)
    grafiche-speciali/       informativa + form (prezzi MISSING)
    rilegatura-notarile/     informativa (prezzi MISSING)
    accedi/ registrati/ area-personale/
  admin/           # demo back-office (mock)
    page.tsx                 dashboard
    ordini/                  lista + dettaglio stub
lib/
  configurator/    # tipi, catalogo opzioni, formula prezzo, state
  mocks/           # auth, stripe, resend, supabase, upload
  content/         # copy IT recuperato
```

## Configuratore (modulare, 2D oggi → 3D dopo)

```
ConfiguratorProvider (React context + localStorage mock save)
  ├── ProgressBar
  ├── StepCover | StepMaterial | StepPrint | StepBinding | StepDetails
  ├── OrderSummary (live price)
  ├── ColorPreviewModal (lens zoom — non 3D)
  └── adapters/ future: AdvancedPreview3D (NON implementato)
```

- Stato: in-memory + opzionale `localStorage` “salva configurazione” (mock).  
- Back-nav: mantiene selezioni.  
- Prezzo: **solo** formula recuperata dal live (`lib/configurator/pricing.ts`).  
- Upload PDF: UI + progress simulato; file non inviati a servizi reali.  
- Checkout: riceve config via query/sessionStorage; Stripe redirect **simulato**.

## Integrazioni mock

| Servizio | Interfaccia | Comportamento Fase 1 |
|---|---|---|
| Supabase | `lib/mocks/supabase.ts` | sessioni/utente in memory + localStorage |
| Auth | login/register/logout mock | nessun IdP reale |
| Stripe | `createCheckoutSession` mock | URL `/checkout/esito?demo=1` |
| Resend | `sendEmail` mock | log console / toast “email simulata” |
| Storage | upload mock | progress bar fake, note WeTransfer ≤50MB futura |

## Sicurezza / dati

- Nessun credential hardcoded.  
- RLS, ruoli admin, webhook firmato: **fase successiva** (UI ruoli solo visuale).  
- Upload privati ≤50MB + fallback WeTransfer: documentato, non implementato end-to-end.

## SEO

- Metadata per-route (title/description stub allineati agli URL live).  
- Canonical host da env (`NEXT_PUBLIC_SITE_URL`).  
- Sitemap mirror degli URL originali + nuove pagine demo escluse o `noindex` dove appropriato.

## Design system (brand)

- Palette: night slate `#1e293b`, accent bordeaux craft `#7f2d14`, carta calda con texture (non flat white).  
- Tipografia: serif display (es. Fraunces / Libre Baskerville) + sans editoriale (es. Source Sans 3) — **non** Inter/Roboto/Arial.  
- Motion: 2–3 ingressi intenzionali (hero, step transition, summary); rispetto reduced-motion.  
- Hero full-bleed con fotografia prodotto recuperata.
