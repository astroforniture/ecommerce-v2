"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ = [
  {
    q: "Posso sapere il prezzo prima di ordinare?",
    a: "Sì, assolutamente! Il nostro configuratore ti mostra il prezzo in tempo reale mentre scegli le opzioni. Saprai esattamente quanto costa prima di procedere con l'ordine.",
  },
  {
    q: "Posso ritirare la tesi a Mantova?",
    a: "Certo! Puoi ritirare la tua tesi presso il nostro punto vendita in Largo Pradella 2 a Mantova. Il ritiro è gratuito e puoi controllare la qualità insieme a noi.",
  },
  {
    q: "Spedite in tutta Italia?",
    a: "Sì, spediamo in tutta Italia con corriere espresso. La tesi viene imballata con cura per arrivare perfetta. Consegna in 2-3 giorni lavorativi.",
  },
  {
    q: "Posso chiedere aiuto prima di ordinare?",
    a: "Certamente! Scrivici su WhatsApp al 348 2430910 o chiamaci. Siamo qui per aiutarti a scegliere le opzioni migliori per la tua tesi.",
  },
  {
    q: "Il configuratore è vincolante?",
    a: "No, serve per ottenere un preventivo rapido e chiaro prima della conferma.",
  },
  {
    q: "Fate anche urgenze?",
    a: "Sì, quando possibile gestiamo anche richieste urgenti. Scrivici su WhatsApp per verificare disponibilità e tempi.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:px-6 md:py-20">
      <h2 className="text-center font-display text-3xl text-night md:text-4xl">
        Domande frequenti
      </h2>
      <p className="mt-3 text-center text-muted">
        Tutto quello che devi sapere sulla stampa e rilegatura tesi
      </p>
      <div className="mt-10 divide-y divide-night/10 border-y border-night/10">
        {FAQ.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-4 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="font-medium text-night">{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-bordeaux transition",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-4 text-sm leading-relaxed text-muted">{item.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
