# Astro Legatoria 2.0 — Task plan

## Fase 1 — Versione navigabile (questa delivery)

- [x] Analisi live site (pagine, menu, asset, copy, configuratore, prezzi)
- [x] Tentativo accesso redesign repo → **inaccessibile**; gap documentato
- [x] `PROJECT_PLAN.md` / `ARCHITECTURE.md` / `TASKS.md` (store + mirror repo)
- [x] Scaffold Next.js App Router + TS + Tailwind + Motion in `/legatoria`
- [x] Recovery asset immagini locali + copy IT
- [x] Layout site (header/footer/WhatsApp/cookie banner mock)
- [x] Homepage brand-first
- [x] Pagine: chi-siamo, contatti, termini, privacy, cookie
- [x] Pagine informative: restauro, grafiche-speciali, rilegatura-notarile (prezzi MISSING)
- [x] Configuratore 5 step + formula recuperata + summary + mock upload/salva
- [x] Checkout mock + esito demo
- [x] Auth mock: registrati, accedi, area personale
- [x] Demo back-office: dashboard, ordini list/detail, ruoli UI-only
- [x] Mock Supabase / Stripe / Resend + `.env.example`
- [x] Dev server + verifica navigazione
- [x] Screenshot demo in `media/fase-1/`
- [x] Branch + PR

## Fase 2 — Backend reale (non in questa delivery)

- [ ] Progetto Supabase (dev/test/prod) + schema ordini/config/utenti
- [ ] Auth Supabase + RLS
- [ ] Storage upload PDF privati ≤50MB + nota WeTransfer
- [ ] Ricalcolo prezzo server-side (stessa formula)
- [ ] Stripe Checkout + webhooks firmati
- [ ] Resend: conferma ordine, contatto, preventivo speciale
- [ ] Persistenza configurazioni salvate
- [ ] Scelta ritiro Mantova vs spedizione (**se business conferma**; oggi MISSING nel configuratore live)
- [ ] Allineamento copy anni/tempi (decisione business)

## Fase 3 — Operatività & SEO

- [ ] Admin ruoli reali (non solo UI)
- [ ] Dashboard ordini live, stati lavorazione
- [ ] Metadata/canonical/sitemap per-route completi
- [ ] Ottimizzazione immagini (AVIF/WebP), Core Web Vitals
- [ ] Favicon/logo grafico se fornito (oggi MISSING)
- [ ] Ambienti Vercel + secret binding
- [ ] (Opzionale) Configuratore avanzato / 3D — adapter già previsto

## Fase 4 — Migrazioni controllate

- [ ] Valutare migrazione dati da DB attuale (non Neon di default)
- [ ] Cutover produzione solo dopo UAT

## Blocchi aperti (decisioni utente)

1. Accesso GitHub al repo redesign (se serve recovery extra).  
2. Conferma formula prezzi / listini aggiornati vs live.  
3. Ritiro gratuito vs spedizione €7 fisso vs tariffa a peso (T&C vs configuratore incoerenti).  
4. Logo grafico / favicon ufficiali.  
5. Anni di esperienza da mostrare (2013 vs 1985 vs 40+).
