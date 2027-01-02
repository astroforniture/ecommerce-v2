import Image from "next/image";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chi Siamo",
  description:
    "La storia di Astro Forniture: rilegatura artigianale a Mantova dal 2013, per notai, professionisti e tesi di laurea.",
};

const TIMELINE = [
  {
    y: "2013",
    t: "Fondazione Astro Forniture",
    d: "Nasce Astro Forniture grazie al subentro alla legatoria Miglioli, azienda leader sul territorio.",
  },
  {
    y: "2013",
    t: "Specializzazione settore notarile",
    d: "Rafforzamento dell'attività di legatoria per notai collaborando con i principali studi sul territorio Mantovano.",
  },
  {
    y: "2015",
    t: "Innovazione tecnologica",
    d: "Integrazione con nuove tecnologie e sviluppo stampa digitale con certificazione Adobe.",
  },
  {
    y: "2018",
    t: "Espansione servizi",
    d: "Ampliamento della gamma di servizi per tesi di laurea e documenti accademici.",
  },
  {
    y: "2020",
    t: "Modernizzazione laboratorio",
    d: "Investimenti in nuove attrezzature professionali per garantire la massima qualità.",
  },
  {
    y: "2022",
    t: "Apertura online",
    d: "Lancio del sito web e del configuratore digitale per ordini personalizzati.",
  },
  {
    y: "2025",
    t: "Oggi",
    d: "Oltre 10 anni di esperienza al servizio di notai, professionisti e studenti.",
  },
];

const GALLERY = [
  "gallery-laboratorio-1.jpg",
  "gallery-laboratorio-2.jpg",
  "maestria-artigianale.jpg",
  "gallery-tesi-colorate.jpg",
  "gallery-volumi-notarili.jpg",
  "gallery-dettaglio-dorso.jpg",
  "gallery-restauro-libro.jpg",
  "gallery-notebook.jpg",
  "gallery-registro-1929.jpg",
  "gallery-libro-rosso.jpg",
  "gallery-enciclopedia.jpg",
  "gallery-libri-antichi-restauro.jpg",
  "gallery-libri-foto.jpg",
  "libri-antichi.jpg",
];

export default function ChiSiamoPage() {
  return (
    <div>
      <section className="border-b border-night/5 bg-night py-16 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Dal 2013
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">La nostra storia</h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Oltre dieci anni di passione, tradizione e innovazione nella
            rilegatura artigianale per notai, professionisti e tesi di laurea.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
        <div>
          <h2 className="font-display text-3xl text-night">
            Una tradizione che continua
          </h2>
          <div className="mt-4 space-y-4 text-muted leading-relaxed">
            <p>
              Astro Forniture nasce nel 2013 grazie al subentro alla storica
              legatoria Miglioli, azienda leader sul territorio mantovano. Fin
              da subito abbiamo raccolto l&apos;eredità di una grande tradizione
              artigianale, portando avanti l&apos;arte della rilegatura a filo
              refe.
            </p>
            <p>
              Negli anni abbiamo sviluppato una specializzazione unica nel
              settore notarile. Nel 2015 abbiamo integrato nuove tecnologie
              sviluppando la stampa digitale con certificazione Adobe.
            </p>
            <p>
              Oggi siamo un punto di riferimento per notai, avvocati, studi
              legali e studenti universitari in tutta la provincia di Mantova.
            </p>
            <p className="text-xs">
              Nota: {SITE.foundedNote}
            </p>
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden">
          <Image
            src="/images/maestria-artigianale.jpg"
            alt="Maestria artigianale in laboratorio"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="bg-white/50 py-14">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-display text-3xl text-night">La nostra evoluzione</h2>
          <p className="mt-2 text-muted">Tappe fondamentali del nostro percorso</p>
          <ol className="mt-8 space-y-6 border-l border-bordeaux/30 pl-6">
            {TIMELINE.map((item) => (
              <li key={`${item.y}-${item.t}`} className="relative">
                <span className="absolute -left-[1.7rem] top-1 h-3 w-3 rounded-full bg-bordeaux" />
                <p className="text-xs font-semibold uppercase tracking-wider text-bordeaux">
                  {item.y}
                </p>
                <h3 className="font-display text-xl text-night">{item.t}</h3>
                <p className="mt-1 text-sm text-muted">{item.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <h2 className="font-display text-3xl text-night">Il nostro laboratorio</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Dove tradizione e innovazione si incontrano. Artigiani esperti e
          attrezzature moderne per standard qualitativi elevati.
        </p>
        <h3 className="mt-10 font-display text-2xl text-night">Il nostro lavoro</h3>
        <p className="mt-2 text-muted">
          Dalla bottega artigianale ai prodotti finiti
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((file) => (
            <div key={file} className="relative aspect-square overflow-hidden">
              <Image
                src={`/images/${file}`}
                alt={file.replace(/[-.]/g, " ")}
                fill
                className="object-cover"
                sizes="(max-width:768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
