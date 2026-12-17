# Astro Legatoria 2.0 — Project Plan (Fase 1)

**Scope:** rebuild navigabile del sito corporate/configuratore tesi.  
**Fonti:** analisi sola lettura di https://www.astrolegatoria.it/ (2026-12-05).  
**Repo redesign** `borellamario-hash/v0-legatoria-website-redesign`: **inaccessibile** (gap: nessun codice/branch redesign recuperabile via GitHub App).  
**Vincoli:** nessun tocco a produzione, DB reali, Stripe/Resend reali, secret reali. Nessun prezzo/opzione inventata; gap → **MISSING**.

## Layout repository

Il checkout `astroforniture/ecommerce-v2` contiene già l’ecommerce Vite (ufficio/sanitario). Per non distruggere storia/codice non correlato, l’app Next.js Legatoria vive in:

```
/legatoria/          ← Next.js App Router (questo progetto)
/docs/legatoria/     ← mirror documenti di piano
/(resto root)        ← ecommerce-v2 esistente, intatto
```

## Inventario funzionale (dal sito live)

### Pagine pubbliche (URL preservati)

| URL | Contenuto recuperato |
|---|---|
| `/` | Landing tesi: hero, 4 passaggi, vantaggi, ritiro/spedizione, processo artigianale, FAQ, sezione notai, CTA |
| `/configura` | Configuratore tesi 5 step + form Progetti Grafici / Restauro |
| `/checkout` | Checkout ordine da `?config=` JSON → Stripe (mock in Fase 1) |
| `/chi-siamo` | Storia dal 2013, timeline, laboratorio, galleria |
| `/contatti` | Form + sedi + telefoni + email + orari + link Maps |
| `/termini-condizioni` | T&C Gennaio 2025 |
| `/privacy` | Privacy Gennaio 2025 |
| `/cookie` | Cookie policy Gennaio 2025 |

### URL richiesti dal brief ma **assenti** sul live (404) → pagine informative stub / sezioni derivate

| Richiesta brief | Esito live | Approccio Fase 1 |
|---|---|---|
| `/restauro`, `/grafiche-speciali` | Solo form in `/configura` | Pagina informativa + form mock (prezzi **MISSING**) |
| `/rilegatura-notarile` | Solo sezione home | Pagina informativa (prezzi **MISSING**) |
| Listini / preventivi scaricabili | Assenti | Preventivo = riepilogo configuratore |
| Carrello multi-prodotto | Assente | Flusso diretto configura → checkout |
| Auth / area personale / back-office | Assenti sul live | **Nuove** pagine demo mock (Fase 1) |

### Configuratore — opzioni e prezzi recuperati

Formula (client-side, verificata live):

```
perCopia = copertina(15|8) + materiale(10 se rigida) + rilegatura(25|0) + interni.price × facciate
subtotale = perCopia × copie
sconto% = 2→5%, 3→10%, ≥4→15%
totale = subtotale × (1 − sconto/100) + spedizione(7)
```

| Step | Opzioni recuperate |
|---|---|
| 1 Copertina | Rigida +€15 · Cartoncino +€8 · form Progetti/Restauro |
| 2 Materiale | Cartoncino: 7 colori (€0). Rigida: Ecopelle/Similpelle/½ Tela +€10 + palette colori + incisione Oro/Argento/Nessuna (€0) |
| 3 Stampa | Uso mano 80g F €0.20 · F/R €0.15 · Bianco 100g F €0.25 · F/R €0.20; facciate 10–500 (default 50) |
| 4 Rilegatura | Filo refe +€25 · Brossura +€0 |
| 5 Dettagli | Copie 1–100 + sconti; upload PDF UI (max 100MB dichiarato) |

**MISSING (non inventare):** formato A4/A5, B/N vs colore separati, scelta ritiro/spedizione nel configuratore, supplementi urgenza, testo incisione, preview 3D, salva config nativo live, listino PDF, validazione server totale, upload reale file al checkout.

### Contatti / business (recuperati)

- **Ragione sociale:** Astro Forniture di Borella Mario — P.IVA 02383560204  
- **Email:** info@astro-forniture.it  
- **Laboratorio:** Str. Cisa 7, 46047 Porto Mantovano (MN) — Tel 0376 399311  
- **Punto vendita grafica / ritiro:** Largo Pradella 2, 46100 Mantova — Tel 0376 329959  
- **WhatsApp:** +39 348 2430910  
- **Orari:** Lun–Ven 8:00–18:00; Sab 9:00–13:00; Dom chiuso  

**Incoerenze copy da segnalare (non “risolvere” inventando):** “40+ anni” / “dal 1985” (footer contatti) vs “dal 2013” (chi-siamo). Tempi: 24/48 ore vs 5–7 giorni vs 2–3 giorni spedizione.

### Asset grafici

Logo immagine: **MISSING** sul live (brand = testo). Foto hero, materiali, galleria: recuperate in `legatoria/public/images/` da `astrolegatoria.it/images/*`. Favicon: **MISSING**.

### Stack live osservato

Next.js (v0.app) + Tailwind/shadcn + Stripe + DB (health OK). Non Neon obbligatorio; target Fase 2+: Supabase.

## Deliverable Fase 1 (questo lavoro)

1. Docs piano/architettura/task (store + mirror repo)  
2. Scaffold Next.js App Router + TS + Tailwind + Motion + UI riusabile  
3. Asset/copy locali recuperati  
4. Homepage brand-first navigabile  
5. Pagine pubbliche live + stub informative dove 404  
6. Configuratore con sola logica recuperata + mock upload/salva  
7. Demo back-office (mock)  
8. Registrazione / login / area personale (mock auth)  
9. Mock Stripe / Resend / Supabase  
10. `.env.example` placeholder  
11. Dev server verificato  
12. Metadata SEO stub su URL originali  

## Fuori scope Fase 1

3D configurator, RLS reale, webhook Stripe reali, upload privati ≤50MB su Storage, migrazione Neon, deploy pubblico, prezzi inventati.
