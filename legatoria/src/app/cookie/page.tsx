import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy — Astro Legatoria. Aggiornata Gennaio 2025.",
};

export default function CookiePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">Legale</p>
      <h1 className="mt-2 font-display text-4xl text-night">Cookie Policy</h1>
      <p className="mt-2 text-sm text-muted">Ultimo aggiornamento: Gennaio 2025</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <p><strong className="text-night">Tecnici:</strong> cookie_consent (1 anno), session (sessione).</p>
        <p><strong className="text-night">Analitici (solo con consenso):</strong> _ga, _ga_* (2 anni).</p>
        <p><strong className="text-night">Terze parti:</strong> Stripe per i pagamenti.</p>
        <p>Puoi gestire i cookie dalle impostazioni del browser (Chrome, Firefox, Safari, Edge).</p>
      </div>
    </article>
  );
}
