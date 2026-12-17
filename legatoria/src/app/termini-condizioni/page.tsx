import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Termini e Condizioni",
  description: "Termini e Condizioni di Vendita — Astro Forniture di Borella Mario. Aggiornato Gennaio 2025.",
};

export default function TerminiPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16 prose-legatoria">
      <p className="text-xs uppercase tracking-[0.2em] text-bordeaux">Legale</p>
      <h1 className="mt-2 font-display text-4xl text-night">Termini e Condizioni di Vendita</h1>
      <p className="mt-2 text-sm text-muted">Ultimo aggiornamento: Gennaio 2025</p>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-xl text-night">1. Informazioni generali</h2>
          <p>Titolare: Astro Forniture di Borella Mario — P.IVA 02383560204 — Str. Cisa 7, 46047 Porto Mantovano (MN). Email: info@astro-forniture.it.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">2. Prodotti personalizzati e diritto di recesso</h2>
          <p>I prodotti sono realizzati su misura. Ai sensi dell&apos;art. 59 c.1 lett. c D.Lgs. 206/2005, il diritto di recesso è escluso per beni confezionati su misura o chiaramente personalizzati.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">3. Lavorazione artigianale</h2>
          <p>Tempi standard di lavorazione: 24-48 ore lavorative; fino a 5 giorni in alta stagione/sessioni di laurea. Lievi variazioni artigianali non costituiscono difetto. Il cliente è responsabile della correttezza dei file PDF inviati.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">4. Spedizione e ritiro</h2>
          <p>Ritiro gratuito presso Laboratorio (Str. Cisa 7) e Punto Vendita (Largo Pradella 2). Spedizione con corriere espresso; sul configuratore live viene applicata una spedizione fissa di €7 (incoerenza con T&amp;C che citano destinazione/peso — da allineare in Fase 2).</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">5. Pagamenti</h2>
          <p>Pagamenti tramite Stripe (PCI-DSS L1): Visa, Mastercard, American Express. Prezzi IVA inclusa. Addebito alla conferma dell&apos;ordine.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">6. Garanzia e reclami</h2>
          <p>Reclami entro 14 giorni dalla consegna a info@astro-forniture.it. Danni da trasporto da segnalare entro 24 ore.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-night">7. Foro competente</h2>
          <p>Foro di Mantova.</p>
        </section>
      </div>
    </article>
  );
}
