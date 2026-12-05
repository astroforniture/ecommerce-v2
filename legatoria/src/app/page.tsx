import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { FaqSection } from "@/components/home/FaqSection";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bordeaux">
          Quattro passaggi
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl text-night md:text-4xl">
          Ordina la tua tesi in modo semplice
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Dal preventivo al ritiro o alla spedizione, tutto chiaro e veloce.
        </p>
        <ol className="mt-10 grid gap-8 md:grid-cols-4">
          {[
            {
              t: "Configura",
              d: "Scegli copie, colore, copertina e tipo di rilegatura.",
            },
            {
              t: "Vedi subito il prezzo",
              d: "Il configuratore aggiorna il preventivo in tempo reale.",
            },
            {
              t: "Invia il PDF",
              d: "Carica il file o invialo per la verifica prima della stampa.",
            },
            {
              t: "Ritira o ricevi a casa",
              d: "Passa in negozio a Mantova oppure scegli la spedizione nazionale.",
            },
          ].map((item, i) => (
            <li key={item.t} className="relative">
              <span className="font-display text-4xl text-bordeaux/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-xl text-night">{item.t}</h3>
              <p className="mt-2 text-sm text-muted">{item.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Link
            href="/configura"
            className="inline-flex h-12 items-center rounded-md bg-bordeaux px-6 text-sm font-semibold text-white hover:bg-bordeaux-deep"
          >
            Configura ora la tua tesi
          </Link>
        </div>
      </section>

      <section className="border-y border-night/5 bg-white/40 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-display text-3xl text-night md:text-4xl">
            Perché scegliere {SITE.brand}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Rilegatura artigianale, prezzi trasparenti e assistenza dedicata per
            la tua tesi.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                t: "Tesi pronta in tempi rapidi",
                d: "Lavoriamo velocemente, anche per urgenze e consegne in 24/48 ore quando possibile.",
              },
              {
                t: "Prezzo chiaro subito",
                d: "Calcoli il preventivo online prima di ordinare, senza sorprese.",
              },
              {
                t: "Rilegatura artigianale",
                d: "Cucitura a filo refe e materiali selezionati per una tesi elegante e resistente.",
              },
              {
                t: "Assistenza diretta",
                d: "Hai dubbi? Scrivici su WhatsApp prima di procedere.",
              },
              {
                t: "Ritiro a Mantova",
                d: "Puoi ritirare la tua tesi nel punto vendita di Largo Pradella 2.",
              },
              {
                t: "Spedizione in Italia",
                d: "Ricevi la tesi direttamente a casa con spedizione tracciata.",
              },
            ].map((item) => (
              <div key={item.t}>
                <h3 className="font-display text-xl text-night">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-20">
        <div>
          <h2 className="font-display text-3xl text-night md:text-4xl">
            Ritiro a Mantova o spedizione in tutta Italia
          </h2>
          <p className="mt-3 text-muted">
            Scegli la soluzione più comoda per te.
          </p>
          <div className="mt-8 space-y-8">
            <div>
              <h3 className="font-display text-xl text-night">Ritiro a Mantova</h3>
              <p className="mt-2 text-sm text-muted">
                Configura online, conferma il preventivo e ritira in Largo
                Pradella 2. Ritiro in negozio, assistenza diretta, pagamento
                secondo modalità disponibili.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl text-night">
                Spedizione in tutta Italia
              </h3>
              <p className="mt-2 text-sm text-muted">
                Spedizione tracciata, imballaggio protettivo, consegna nazionale.
              </p>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted">
            Nota: sul configuratore live la spedizione è fissa a €7; la scelta
            ritiro/spedizione nel flusso di prezzo è MISSING (vedi T&amp;C).
          </p>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-sm">
          <Image
            src="/images/edizione-bordeaux.jpg"
            alt="Volume bordeaux con carta marmorizzata"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-night py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-display text-3xl md:text-4xl">
            Rilegatura artigianale per una tesi che dura
          </h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Ogni tesi viene lavorata con cura, materiali selezionati e attenzione
            ai dettagli.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                img: "/images/lavorazione-cucitura.jpg",
                t: "Cucitura a Filo Refe",
                d: "Ogni fascicolo viene cucito singolarmente con filo di cotone cerato, garantendo una tenuta perfetta nel tempo.",
              },
              {
                img: "/images/lavorazione-dorso.jpg",
                t: "Incollatura del Dorso",
                d: "Colle professionali a pH neutro che non ingialliscono e mantengono la flessibilità per decenni.",
              },
              {
                img: "/images/hero-volumi-oro.jpg",
                t: "Rivestimento Copertina",
                d: "Materiali pregiati come ecopelle, similpelle o tela, applicati con precisione millimetrica.",
              },
            ].map((item) => (
              <article key={item.t}>
                <div className="relative mb-4 aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.t}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-display text-xl">{item.t}</h3>
                <p className="mt-2 text-sm text-white/70">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <h2 className="font-display text-3xl text-night md:text-4xl">
              Legatoria per notai e professionisti
            </h2>
            <p className="mt-3 text-muted">
              Realizziamo rilegature artigianali per notai, avvocati e studi
              legali, con materiali selezionati e lavorazioni curate.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li>
                <strong className="text-night">Conformità normativa</strong> —
                requisiti legali per atti notarili
              </li>
              <li>
                <strong className="text-night">Tempi certi</strong> — consegne
                puntuali per le scadenze
              </li>
              <li>
                <strong className="text-night">Assistenza dedicata</strong> — un
                referente per le vostre esigenze
              </li>
            </ul>
            <p className="mt-4 text-xs text-muted">
              Prezzi rilegatura notarile: MISSING (preventivo su richiesta).
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/rilegatura-notarile"
                className="inline-flex h-11 items-center rounded-md bg-night px-5 text-sm font-semibold text-white hover:bg-night-soft"
              >
                Scopri il servizio
              </Link>
              <Link
                href="/contatti"
                className="inline-flex h-11 items-center rounded-md border border-night/15 bg-white/70 px-5 text-sm font-semibold text-night hover:bg-white"
              >
                Contattaci
              </Link>
            </div>
          </div>
          <div className="relative min-h-[280px] overflow-hidden">
            <Image
              src="/images/gallery-volumi-notarili.jpg"
              alt="Volumi notarili rilegati"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-night/5 bg-gradient-to-br from-bordeaux to-bordeaux-deep py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">
              Scopri subito quanto costa la tua tesi
            </h2>
            <p className="mt-2 text-white/80">
              Configura stampa, copie e rilegatura in meno di un minuto.
            </p>
          </div>
          <Link
            href="/configura"
            className="inline-flex h-12 items-center rounded-md bg-white px-6 text-sm font-semibold text-bordeaux hover:bg-paper"
          >
            Calcola prezzo ora
          </Link>
        </div>
      </section>
    </>
  );
}
