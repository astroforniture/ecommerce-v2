"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CheckoutConfig } from "@/lib/configurator/types";
import { mockCreateCheckoutSession, mockSendEmail } from "@/lib/mocks/services";
import { formatEuro } from "@/lib/utils";

function parseConfig(raw: string | null): CheckoutConfig | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CheckoutConfig;
  } catch {
    try {
      return JSON.parse(decodeURIComponent(raw)) as CheckoutConfig;
    } catch {
      return null;
    }
  }
}

function CheckoutInner() {
  const params = useSearchParams();
  const config = useMemo(() => {
    const fromQuery = parseConfig(params.get("config"));
    if (fromQuery) return fromQuery;
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("astro_checkout_config");
      return saved ? parseConfig(saved) : null;
    }
    return null;
  }, [params]);

  const [form, setForm] = useState({
    nome: "",
    cognome: "",
    email: "",
    telefono: "",
    indirizzo: "",
    citta: "",
    cap: "",
    provincia: "",
    note: "",
    richiedeFattura: false,
    codiceFiscale: "",
    ragioneSociale: "",
    partitaIva: "",
    codiceSDI: "",
    pec: "",
    accettato: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!config) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-night">Nessun ordine trovato</h1>
        <p className="mt-3 text-muted">
          Configura il tuo prodotto prima di procedere al checkout.
        </p>
        <Link
          href="/configura"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-bordeaux px-5 text-sm font-semibold text-white"
        >
          Vai al Configuratore
        </Link>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (
      !form.nome ||
      !form.cognome ||
      !form.email ||
      !form.telefono ||
      !form.indirizzo ||
      !form.citta ||
      !form.cap ||
      !form.provincia ||
      !form.accettato
    ) {
      setError("Completa i campi obbligatori e accetta i termini.");
      return;
    }
    if (form.richiedeFattura && !form.codiceFiscale) {
      setError("Per la fattura elettronica è richiesto il Codice Fiscale.");
      return;
    }
    setLoading(true);
    await mockSendEmail({
      to: form.email,
      subject: "Conferma ordine (mock)",
      body: `Ordine demo per ${form.nome} ${form.cognome}`,
    });
    const session = await mockCreateCheckoutSession({
      totale: config!.totale,
      email: form.email,
    });
    window.location.href = session.checkoutUrl;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <div className="mb-6 flex items-center justify-between rounded-lg bg-night px-4 py-3 text-sm text-white">
        <Link href="/configura" className="hover:underline">
          ← Torna al configuratore
        </Link>
        <span>Pagamento sicuro (mock Stripe)</span>
      </div>
      <h1 className="font-display text-3xl text-night md:text-4xl">
        Completa il tuo ordine
      </h1>
      <form
        onSubmit={onSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]"
      >
        <div className="space-y-6">
          <section className="rounded-xl border border-night/10 bg-white/70 p-5">
            <h2 className="font-display text-xl text-night">Dati personali</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["nome", "Nome *"],
                  ["cognome", "Cognome *"],
                  ["email", "Email *"],
                  ["telefono", "Telefono *"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="text-sm">
                  <span className="text-muted">{label}</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form[key]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [key]: e.target.value }))
                    }
                    type={key === "email" ? "email" : "text"}
                    required
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-night/10 bg-white/70 p-5">
            <h2 className="font-display text-xl text-night">
              Indirizzo di spedizione
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm sm:col-span-2">
                <span className="text-muted">Indirizzo *</span>
                <input
                  className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                  value={form.indirizzo}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, indirizzo: e.target.value }))
                  }
                  required
                />
              </label>
              <label className="text-sm">
                <span className="text-muted">Città *</span>
                <input
                  className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                  value={form.citta}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, citta: e.target.value }))
                  }
                  required
                />
              </label>
              <label className="text-sm">
                <span className="text-muted">CAP *</span>
                <input
                  className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                  value={form.cap}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, cap: e.target.value }))
                  }
                  required
                />
              </label>
              <label className="text-sm">
                <span className="text-muted">Provincia *</span>
                <input
                  className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                  value={form.provincia}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, provincia: e.target.value }))
                  }
                  required
                />
              </label>
              <label className="text-sm sm:col-span-2">
                <span className="text-muted">Note per la consegna</span>
                <input
                  className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                  value={form.note}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, note: e.target.value }))
                  }
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-night/10 bg-white/70 p-5">
            <label className="flex items-center gap-2 text-sm text-night">
              <input
                type="checkbox"
                checked={form.richiedeFattura}
                onChange={(e) =>
                  setForm((f) => ({ ...f, richiedeFattura: e.target.checked }))
                }
              />
              Richiedo fattura elettronica
            </label>
            {form.richiedeFattura && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="text-sm sm:col-span-2">
                  <span className="text-muted">Codice Fiscale *</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form.codiceFiscale}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, codiceFiscale: e.target.value }))
                    }
                  />
                </label>
                <label className="text-sm">
                  <span className="text-muted">Ragione Sociale</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form.ragioneSociale}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, ragioneSociale: e.target.value }))
                    }
                  />
                </label>
                <label className="text-sm">
                  <span className="text-muted">Partita IVA</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form.partitaIva}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, partitaIva: e.target.value }))
                    }
                  />
                </label>
                <label className="text-sm">
                  <span className="text-muted">Codice SDI</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form.codiceSDI}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, codiceSDI: e.target.value }))
                    }
                  />
                </label>
                <label className="text-sm">
                  <span className="text-muted">PEC</span>
                  <input
                    className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
                    value={form.pec}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, pec: e.target.value }))
                    }
                  />
                </label>
              </div>
            )}
          </section>

          <label className="flex items-start gap-2 text-sm text-muted">
            <input
              type="checkbox"
              className="mt-1"
              checked={form.accettato}
              onChange={(e) =>
                setForm((f) => ({ ...f, accettato: e.target.checked }))
              }
              required
            />
            <span>
              Accetto i{" "}
              <Link href="/termini-condizioni" className="underline">
                Termini e Condizioni
              </Link>{" "}
              e confermo che il prodotto artigianale può presentare lievi
              imperfezioni. Ho letto la{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>{" "}
              e la{" "}
              <Link href="/cookie" className="underline">
                Cookie Policy
              </Link>
              .
            </span>
          </label>

          {error && <p className="text-sm text-red-700">{error}</p>}
          <Button type="submit" size="lg" disabled={loading}>
            {loading ? "Preparazione pagamento mock…" : "Procedi al Pagamento"}
          </Button>
          <p className="text-xs text-muted">
            Pagamento sicuro con Stripe — in Fase 1 la sessione è simulata.
          </p>
        </div>

        <aside className="h-fit rounded-xl border border-night/10 bg-night p-5 text-white lg:sticky lg:top-24">
          <h2 className="font-display text-xl">Riepilogo ordine</h2>
          <dl className="mt-4 space-y-2 text-sm text-white/80">
            <div className="flex justify-between">
              <dt>Copertina</dt>
              <dd className="capitalize">{config.copertina}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Materiale</dt>
              <dd>{config.materiale || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Colore</dt>
              <dd>{config.colore || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Interni</dt>
              <dd>{config.interni}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Rilegatura</dt>
              <dd>{config.rilegatura}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Facciate</dt>
              <dd>{config.facciate}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Copie</dt>
              <dd>{config.copie}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Sconto</dt>
              <dd>{config.sconto}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Spedizione</dt>
              <dd>{formatEuro(config.spedizione)}</dd>
            </div>
            <div className="flex justify-between border-t border-white/20 pt-3 text-base font-semibold text-white">
              <dt>Totale</dt>
              <dd className="text-gold">{formatEuro(config.totale)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-white/50">IVA inclusa</p>
        </aside>
      </form>
    </div>
  );
}

export function CheckoutClient() {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-20 text-center text-muted">Caricamento checkout…</div>
      }
    >
      <CheckoutInner />
    </Suspense>
  );
}
