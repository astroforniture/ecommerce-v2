import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Contatta Astro Legatoria a Mantova: laboratorio, punto vendita, WhatsApp e form di contatto.",
};

export default function ContattiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="font-display text-4xl text-night">Contattaci</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Siamo qui per rispondere alle tue domande e aiutarti a trovare la
        soluzione di rilegatura perfetta per le tue esigenze.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <ContactForm />

        <div className="space-y-6">
          <section className="rounded-xl border border-night/10 bg-white/70 p-6">
            <h2 className="font-display text-xl text-night">
              Informazioni di contatto
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted">
              <div>
                <p className="font-semibold text-night">{SITE.lab.label}</p>
                <p>
                  {SITE.lab.address}
                  <br />
                  {SITE.lab.city}
                </p>
              </div>
              <div>
                <p className="font-semibold text-night">{SITE.shop.label}</p>
                <p>
                  {SITE.shop.address}
                  <br />
                  {SITE.shop.city}
                </p>
              </div>
              <div>
                <p className="font-semibold text-night">Telefono</p>
                <p>
                  Laboratorio:{" "}
                  <a href={SITE.lab.phoneHref} className="text-bordeaux">
                    {SITE.lab.phone}
                  </a>
                </p>
                <p>
                  Grafica:{" "}
                  <a href={SITE.shop.phoneHref} className="text-bordeaux">
                    {SITE.shop.phone}
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-night">Email</p>
                <a href={`mailto:${SITE.email}`} className="text-bordeaux">
                  {SITE.email}
                </a>
              </div>
              <div>
                <p className="font-semibold text-night">Orari</p>
                <ul>
                  {SITE.hours.map((h) => (
                    <li key={h.days}>
                      {h.days}: {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-night/10 bg-white/70 p-6">
            <h2 className="font-display text-xl text-night">Come raggiungerci</h2>
            <p className="mt-2 text-sm text-muted">
              Mappa interattiva (link esterno — nessun iframe embedded sul live).
            </p>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex h-11 items-center rounded-md bg-night px-5 text-sm font-semibold text-white"
            >
              Visualizza su Google Maps
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
