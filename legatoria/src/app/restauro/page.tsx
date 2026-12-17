import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Restauro volumi",
  description: "Restauro di volumi antichi e rilegature speciali — preventivo su misura.",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">Servizio</p>
      <h1 className="mt-2 font-display text-4xl text-night">Restauro volumi</h1>
      <p className="mt-4 text-muted">Restauro di volumi antichi e lavori di conservazione. Sul sito originale il servizio è accessibile tramite il form «Progetti Grafici e Restauro Volumi» nel configuratore.</p>
      <p className="mt-4 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
        Prezzi e listino: <strong>MISSING</strong> — sul sito originale non esiste una pagina dedicata con tariffe; il preventivo è su richiesta (entro 24 ore).
      </p>
      <div className="mt-8 space-y-3 text-sm text-muted">
        <p>Materiali e tecniche valutati caso per caso.</p><p>Invio foto/documentazione utile per il preventivo.</p>
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/configura" className="inline-flex h-11 items-center rounded-md bg-bordeaux px-5 text-sm font-semibold text-white">
          Richiedi preventivo dal configuratore
        </Link>
        <Link href="/contatti" className="inline-flex h-11 items-center rounded-md border border-night/15 bg-white px-5 text-sm font-semibold text-night">
          Contattaci
        </Link>
      </div>
    </div>
  );
}
