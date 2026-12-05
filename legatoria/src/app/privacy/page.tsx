import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Informativa privacy — Astro Forniture di Borella Mario. Aggiornata Gennaio 2025.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">Legale</p>
      <h1 className="mt-2 font-display text-4xl text-night">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Ultimo aggiornamento: Gennaio 2025</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <p>Titolare del trattamento: Astro Forniture di Borella Mario, Str. Cisa 7, 46047 Porto Mantovano (MN), email info@astro-forniture.it.</p>
        <p>Trattiamo dati di contatto e ordine per eseguire il contratto, adempiere obblighi di legge e, con consenso, analitica (Google Analytics anonimizzato).</p>
        <p>Conservazione: ordini 10 anni; navigazione 26 mesi; contatti 2 anni.</p>
        <p>Condivisione con: Stripe, corrieri, Google (se consenso), commercialista. Diritti GDPR esercitabili contattando il titolare o il Garante.</p>
      </div>
    </article>
  );
}
