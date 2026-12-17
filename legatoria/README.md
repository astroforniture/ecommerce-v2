# Astro Legatoria 2.0 (Fase 1)

Sito corporate + configuratore tesi — Next.js App Router, TypeScript, Tailwind, Framer Motion.

## Perché `/legatoria` e non la root del repo?

Il repository `ecommerce-v2` contiene già l’ecommerce Vite (ufficio/sanitario). Questa app è il nuovo progetto Legatoria e convive senza distruggere la storia esistente. Vedi `docs/ARCHITECTURE.md`.

## Avvio locale

```bash
cd legatoria
cp .env.example .env.local   # opzionale
npm install
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000).

- Configuratore: `/configura`
- Demo back-office: `/admin`
- Auth mock: `/accedi`, `/registrati`, `/area-personale`

## Vincoli Fase 1

- Nessun Stripe/Resend/Supabase reale (mock)
- Nessun prezzo inventato — solo formula recuperata dal live
- Redesign repo GitHub non accessibile al momento dell’analisi

## Documentazione

- `docs/PROJECT_PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/TASKS.md`
