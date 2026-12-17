"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ZoomIn, Upload, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  BINDINGS,
  CARTONCINO_COLORS,
  COVERS,
  ECOPELLE_COLORS,
  FACES_MAX,
  FACES_MIN,
  INCISIONS,
  MATERIALS,
  PAPERS,
  SIMILPELLE_COLORS,
  TELA_COLORS,
} from "@/lib/configurator/catalog";
import { calculatePrice } from "@/lib/configurator/pricing";
import {
  INITIAL_STATE,
  STEP_META,
  type CheckoutConfig,
  type ConfiguratorState,
} from "@/lib/configurator/types";
import { mockSendEmail, mockUploadPdf } from "@/lib/mocks/services";
import { cn, formatEuro } from "@/lib/utils";

const SAVE_KEY = "astro_legatoria_saved_config";

export function ConfiguratorApp() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<ConfiguratorState>(INITIAL_STATE);
  const [preview, setPreview] = useState<{
    src: string;
    label: string;
  } | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [specialOpen, setSpecialOpen] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const [specialForm, setSpecialForm] = useState({
    nome: "",
    telefono: "",
    email: "",
    descrizione: "",
  });
  const [specialStatus, setSpecialStatus] = useState<string | null>(null);

  const price = useMemo(
    () =>
      calculatePrice({
        copertina: state.copertina,
        materiale: state.materiale,
        interni: state.interni,
        rilegatura: state.rilegatura,
        facciate: state.facciate,
        copie: state.copie,
      }),
    [state],
  );

  const stepValid = useMemo(() => {
    switch (state.step) {
      case 1:
        return Boolean(state.copertina);
      case 2:
        if (state.copertina === "cartoncino") return Boolean(state.colore);
        if (!state.materiale || !state.colore) return false;
        if (state.materiale === "mezza-tela") return true;
        return Boolean(state.incisione);
      case 3:
        return (
          Boolean(state.interni) &&
          state.facciate >= FACES_MIN &&
          state.facciate <= FACES_MAX
        );
      case 4:
        return Boolean(state.rilegatura);
      case 5:
        return state.copie >= 1 && state.copie <= 100;
      default:
        return false;
    }
  }, [state]);

  function patch(p: Partial<ConfiguratorState>) {
    setState((s) => ({ ...s, ...p }));
  }

  function selectCover(id: typeof state.copertina) {
    patch({
      copertina: id,
      materiale: null,
      colore: null,
      incisione: null,
    });
  }

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    const accepted: { name: string; size: number }[] = [];
    for (const file of Array.from(files)) {
      if (!file.name.toLowerCase().endsWith(".pdf")) continue;
      setUploadProgress(0);
      await mockUploadPdf(file, setUploadProgress);
      accepted.push({ name: file.name, size: file.size });
    }
    setUploadProgress(null);
    patch({ files: [...state.files, ...accepted] });
  }

  function saveConfig() {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...state, savedAt: new Date().toISOString() }));
    patch({ savedAt: new Date().toISOString() });
    setSaveMsg("Configurazione salvata in locale (mock).");
    setTimeout(() => setSaveMsg(null), 2500);
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        setSaveMsg("Nessuna configurazione salvata.");
        return;
      }
      setState(JSON.parse(raw) as ConfiguratorState);
      setSaveMsg("Configurazione ripristinata.");
    } catch {
      setSaveMsg("Impossibile leggere il salvataggio.");
    }
  }

  function goCheckout() {
    if (!state.copertina || !state.interni || !state.rilegatura) return;
    const config: CheckoutConfig = {
      copertina: state.copertina,
      materiale: state.materiale,
      colore: state.colore,
      incisione: state.incisione,
      interni: state.interni,
      rilegatura: state.rilegatura,
      facciate: state.facciate,
      copie: state.copie,
      totale: Number(price.totale.toFixed(2)),
      spedizione: price.spedizione,
      sconto: price.scontoPercent ? `${price.scontoPercent}%` : "Nessuno",
    };
    sessionStorage.setItem("astro_checkout_config", JSON.stringify(config));
    window.location.href = `/checkout?config=${encodeURIComponent(JSON.stringify(config))}`;
  }

  async function submitSpecial(e: React.FormEvent) {
    e.preventDefault();
    if (!specialForm.nome || !specialForm.email || !specialForm.descrizione) {
      setSpecialStatus("Compila nome, email e descrizione.");
      return;
    }
    await mockSendEmail({
      to: "info@astro-forniture.it",
      subject: `Richiesta progetto speciale — ${specialForm.nome}`,
      body: JSON.stringify(specialForm),
    });
    setSpecialStatus(
      "Richiesta inviata in modalità mock. Ti risponderemo entro 24 ore (simulato).",
    );
  }

  const colorOptions =
    state.copertina === "cartoncino"
      ? CARTONCINO_COLORS
      : state.materiale === "ecopelle"
        ? ECOPELLE_COLORS
        : state.materiale === "similpelle"
          ? SIMILPELLE_COLORS
          : state.materiale === "mezza-tela"
            ? TELA_COLORS
            : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">
          Configuratore tesi
        </p>
        <h1 className="mt-2 font-display text-3xl text-night md:text-4xl">
          Configura la tua rilegatura TESI
        </h1>
        <p className="mt-2 text-muted">
          Personalizza ogni dettaglio della tua rilegatura professionale. Solo
          opzioni e prezzi recuperati dal sito originale.
        </p>
      </div>

      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-night">
            Passo {state.step} di 5 — {STEP_META[state.step - 1]?.title}
          </span>
          <span className="text-muted">{state.step * 20}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-night/10"
          role="progressbar"
          aria-valuenow={state.step * 20}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-bordeaux transition-all duration-300"
            style={{ width: `${state.step * 20}%` }}
          />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <motion.div
          key={state.step}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-xl border border-night/10 bg-white/70 p-5 shadow-soft md:p-7"
        >
          <h2 className="font-display text-2xl text-night">
            {STEP_META[state.step - 1]?.description}
          </h2>

          {state.step === 1 && (
            <div className="mt-6 space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {COVERS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => selectCover(c.id)}
                    className={cn(
                      "overflow-hidden rounded-lg border text-left transition",
                      state.copertina === c.id
                        ? "border-bordeaux bg-bordeaux/5 ring-1 ring-bordeaux"
                        : "border-night/10 hover:border-bordeaux/40",
                    )}
                  >
                    <div className="relative aspect-[4/3]">
                      <Image src={c.image} alt={c.label} fill className="object-cover" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-night">{c.label}</span>
                        <span className="text-sm text-bordeaux">+{formatEuro(c.price)}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{c.description}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="relative py-2 text-center text-sm text-muted">
                <span className="bg-white/70 px-3">oppure</span>
              </div>
              <button
                type="button"
                onClick={() => setSpecialOpen((v) => !v)}
                className="w-full rounded-lg border border-dashed border-bordeaux/40 bg-paper/60 p-5 text-left hover:bg-paper"
              >
                <p className="font-display text-lg text-night">
                  Progetti Grafici e Restauro Volumi
                </p>
                <p className="mt-1 text-sm text-muted">
                  Hai un progetto personalizzato o un volume da restaurare?
                  Descrivici le esigenze: preventivo su misura (prezzi MISSING
                  online).
                </p>
              </button>
              {specialOpen && (
                <form onSubmit={submitSpecial} className="space-y-3 rounded-lg border border-night/10 bg-white p-4">
                  <h3 className="font-display text-xl text-night">
                    Progetti Grafici e Restauro Volumi
                  </h3>
                  <input
                    className="w-full rounded-md border border-night/15 px-3 py-2 text-sm"
                    placeholder="Nome e Cognome *"
                    value={specialForm.nome}
                    onChange={(e) =>
                      setSpecialForm((s) => ({ ...s, nome: e.target.value }))
                    }
                    required
                  />
                  <input
                    className="w-full rounded-md border border-night/15 px-3 py-2 text-sm"
                    placeholder="Telefono"
                    value={specialForm.telefono}
                    onChange={(e) =>
                      setSpecialForm((s) => ({ ...s, telefono: e.target.value }))
                    }
                  />
                  <input
                    type="email"
                    className="w-full rounded-md border border-night/15 px-3 py-2 text-sm"
                    placeholder="Email *"
                    value={specialForm.email}
                    onChange={(e) =>
                      setSpecialForm((s) => ({ ...s, email: e.target.value }))
                    }
                    required
                  />
                  <textarea
                    className="min-h-28 w-full rounded-md border border-night/15 px-3 py-2 text-sm"
                    placeholder="Descrivi il progetto in dettaglio *"
                    value={specialForm.descrizione}
                    onChange={(e) =>
                      setSpecialForm((s) => ({
                        ...s,
                        descrizione: e.target.value,
                      }))
                    }
                    required
                  />
                  <Button type="submit">Invia richiesta (mock)</Button>
                  {specialStatus && (
                    <p className="text-sm text-bordeaux">{specialStatus}</p>
                  )}
                </form>
              )}
            </div>
          )}

          {state.step === 2 && state.copertina === "cartoncino" && (
            <div className="mt-6">
              <p className="mb-4 text-sm text-muted">
                Scegli il colore del cartoncino (clicca sulla lente per
                ingrandire)
              </p>
              <ColorGrid
                colors={CARTONCINO_COLORS}
                selected={state.colore}
                onSelect={(id) => patch({ colore: id })}
                onPreview={setPreview}
              />
            </div>
          )}

          {state.step === 2 && state.copertina === "rigida" && (
            <div className="mt-6 space-y-6">
              <p className="text-sm text-muted">Scegli il materiale (+€10)</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {MATERIALS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() =>
                      patch({
                        materiale: m.id,
                        colore: null,
                        incisione: m.id === "mezza-tela" ? null : state.incisione,
                      })
                    }
                    className={cn(
                      "rounded-lg border p-4 text-left",
                      state.materiale === m.id
                        ? "border-bordeaux bg-bordeaux/5 ring-1 ring-bordeaux"
                        : "border-night/10 hover:border-bordeaux/40",
                    )}
                  >
                    <p className="font-semibold text-night">{m.label}</p>
                    <p className="mt-1 text-sm text-muted">{m.description}</p>
                    <p className="mt-2 text-sm text-bordeaux">
                      +{formatEuro(m.price)}
                    </p>
                  </button>
                ))}
              </div>
              {state.materiale === "mezza-tela" && (
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <Image
                    src="/images/mezza-tela-esempio.jpg"
                    alt="Esempio di rilegatura in mezza tela"
                    fill
                    className="object-cover"
                  />
                  <p className="absolute bottom-2 left-2 rounded bg-night/70 px-2 py-1 text-xs text-white">
                    Esempio di rilegatura in mezza tela
                  </p>
                </div>
              )}
              {state.materiale && (
                <>
                  <p className="text-sm text-muted">
                    Scegli il colore (clicca sulla lente per ingrandire)
                  </p>
                  <ColorGrid
                    colors={colorOptions}
                    selected={state.colore}
                    onSelect={(id) => patch({ colore: id })}
                    onPreview={setPreview}
                  />
                </>
              )}
              {state.materiale && state.materiale !== "mezza-tela" && (
                <div>
                  <p className="mb-3 text-sm text-muted">
                    Scegli il tipo di incisione sul dorso
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {INCISIONS.map((inc) => (
                      <button
                        key={inc.id}
                        type="button"
                        onClick={() => patch({ incisione: inc.id })}
                        className={cn(
                          "rounded-lg border p-4 text-left",
                          state.incisione === inc.id
                            ? "border-bordeaux bg-bordeaux/5 ring-1 ring-bordeaux"
                            : "border-night/10",
                        )}
                      >
                        <p className="font-semibold text-night">{inc.label}</p>
                        <p className="mt-1 text-sm text-muted">{inc.description}</p>
                        <p className="mt-2 text-sm text-muted">
                          +{formatEuro(inc.price)}
                        </p>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    MISSING: campo testo per contenuto dell&apos;incisione (non
                    presente sul live).
                  </p>
                </div>
              )}
            </div>
          )}

          {state.step === 3 && (
            <div className="mt-6 space-y-5">
              <p className="text-sm text-muted">
                Le stampe hanno una tariffa unica per la stampa Bianco/Nero e
                colori. Qualità di stampa certificata Canon ImagePress.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAPERS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => patch({ interni: p.id })}
                    className={cn(
                      "rounded-lg border p-4 text-left",
                      state.interni === p.id
                        ? "border-bordeaux bg-bordeaux/5 ring-1 ring-bordeaux"
                        : "border-night/10",
                    )}
                  >
                    <p className="font-semibold text-night">{p.label}</p>
                    <p className="mt-1 text-sm text-muted">{p.description}</p>
                    <p className="mt-2 text-sm text-bordeaux">
                      {formatEuro(p.pricePerFace)}/facciata
                    </p>
                  </button>
                ))}
              </div>
              {state.interni && (
                <div>
                  <label className="text-sm font-medium text-night" htmlFor="facciate">
                    Numero di facciate
                  </label>
                  <input
                    id="facciate"
                    type="number"
                    min={FACES_MIN}
                    max={FACES_MAX}
                    value={state.facciate}
                    onChange={(e) =>
                      patch({ facciate: Number(e.target.value) || FACES_MIN })
                    }
                    className="mt-2 w-40 rounded-md border border-night/15 px-3 py-2"
                  />
                  <p className="mt-2 text-sm text-muted">
                    Subtotale interni: {formatEuro(price.interiors)}
                  </p>
                </div>
              )}
            </div>
          )}

          {state.step === 4 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {BINDINGS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => patch({ rilegatura: b.id })}
                  className={cn(
                    "rounded-lg border p-5 text-left",
                    state.rilegatura === b.id
                      ? "border-bordeaux bg-bordeaux/5 ring-1 ring-bordeaux"
                      : "border-night/10",
                  )}
                >
                  <p className="font-semibold text-night">{b.label}</p>
                  <p className="mt-1 text-sm text-muted">{b.description}</p>
                  <p className="mt-2 text-sm text-bordeaux">
                    +{formatEuro(b.price)}
                  </p>
                </button>
              ))}
            </div>
          )}

          {state.step === 5 && (
            <div className="mt-6 space-y-6">
              <div>
                <p className="font-medium text-night">Numero di copie</p>
                <p className="text-sm text-muted">Ordina più copie e risparmia!</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => patch({ copie: n })}
                      className={cn(
                        "rounded-md border px-4 py-2 text-sm",
                        state.copie === n
                          ? "border-bordeaux bg-bordeaux text-white"
                          : "border-night/15 bg-white",
                      )}
                    >
                      {n} {n === 1 ? "copia" : "copie"}
                      {n === 2 ? " (−5%)" : n === 3 ? " (−10%)" : n === 4 ? " (−15%)" : ""}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-3 text-sm text-bordeaux underline"
                  onClick={() => patch({ copie: Math.max(5, state.copie) })}
                >
                  Hai bisogno di più copie?
                </button>
                {state.copie >= 5 && (
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={state.copie}
                    onChange={(e) =>
                      patch({ copie: Math.min(100, Math.max(1, Number(e.target.value) || 1)) })
                    }
                    className="ml-3 w-24 rounded-md border border-night/15 px-3 py-1.5 text-sm"
                  />
                )}
              </div>

              <div>
                <p className="font-medium text-night">
                  Carica i tuoi file (PDF, max 100MB)
                </p>
                <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-night/20 bg-paper/50 px-4 py-10 text-center hover:bg-paper">
                  <Upload className="mb-2 h-6 w-6 text-bordeaux" />
                  <span className="text-sm text-muted">
                    Clicca per caricare o trascina i file qui
                  </span>
                  <input
                    type="file"
                    accept=".pdf"
                    multiple
                    className="hidden"
                    onChange={(e) => onFiles(e.target.files)}
                  />
                </label>
                {uploadProgress !== null && (
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-xs text-muted">
                      <span>Upload simulato</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-night/10">
                      <div
                        className="h-full rounded-full bg-bordeaux transition-all"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}
                {state.files.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-night">
                    {state.files.map((f) => (
                      <li key={f.name} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-bordeaux" />
                        {f.name}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 text-xs text-muted">
                  Upload mock (nessun file inviato a server reali). In futuro:
                  Storage privato ≤50MB + nota WeTransfer.
                </p>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                <p className="font-semibold">Controllo pre-pagamento</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>Copertina: {state.copertina}</li>
                  <li>Materiale/colore: {state.materiale || "—"} / {state.colore || "—"}</li>
                  <li>Interni: {state.interni} · {state.facciate} facciate</li>
                  <li>Rilegatura: {state.rilegatura}</li>
                  <li>Copie: {state.copie}</li>
                  <li>File PDF: {state.files.length ? state.files.map((f) => f.name).join(", ") : "nessuno (opzionale)"}</li>
                  <li>Totale: {formatEuro(price.totale)} (IVA inclusa, spedizione inclusa €7)</li>
                </ul>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-night/10 pt-5">
            <Button
              variant="outline"
              disabled={state.step === 1}
              onClick={() => patch({ step: Math.max(1, state.step - 1) })}
            >
              ← Indietro
            </Button>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="sm" onClick={loadSaved}>
                Carica salvata
              </Button>
              <Button variant="outline" size="sm" onClick={saveConfig}>
                <Save className="h-4 w-4" />
                Salva (mock)
              </Button>
              {state.step < 5 ? (
                <Button
                  disabled={!stepValid}
                  onClick={() => patch({ step: state.step + 1 })}
                >
                  Avanti →
                </Button>
              ) : (
                <Button disabled={!stepValid} onClick={goCheckout}>
                  Procedi al Checkout {formatEuro(price.totale)}
                </Button>
              )}
            </div>
          </div>
          {saveMsg && <p className="mt-3 text-sm text-bordeaux">{saveMsg}</p>}
        </motion.div>

        <aside className="h-fit rounded-xl border border-night/10 bg-white/80 p-5 shadow-soft lg:sticky lg:top-24">
          <h3 className="font-display text-xl text-night">Riepilogo ordine</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <Row
              label="Copertina"
              value={
                state.copertina
                  ? formatEuro(price.cover)
                  : "—"
              }
            />
            {state.copertina === "rigida" && (
              <Row label="Materiale" value={formatEuro(price.material)} />
            )}
            <Row
              label={`Interni (${state.facciate} pag.)`}
              value={state.interni ? formatEuro(price.interiors) : "—"}
            />
            <Row
              label="Rilegatura"
              value={state.rilegatura ? formatEuro(price.binding) : "—"}
            />
            <Row label={`Copie ×${state.copie}`} value={formatEuro(price.subtotale)} />
            {price.scontoPercent > 0 && (
              <Row
                label={`Sconto (${price.scontoPercent}%)`}
                value={`−${formatEuro(price.scontoImporto)}`}
                accent
              />
            )}
            <Row label="Spedizione" value={formatEuro(price.spedizione)} />
            <div className="border-t border-night/10 pt-3">
              <Row label="Totale" value={formatEuro(price.totale)} strong />
            </div>
          </dl>
          <p className="mt-4 rounded-md bg-paper px-3 py-2 text-xs text-muted">
            Tempi di consegna stimati: 5–7 giorni lavorativi
          </p>
          {state.colore && colorOptions.find((c) => c.id === state.colore) && (
            <div className="mt-4">
              <p className="mb-2 text-xs uppercase tracking-wide text-muted">
                Anteprima materiale
              </p>
              <button
                type="button"
                className="relative aspect-square w-full overflow-hidden rounded-lg"
                onClick={() => {
                  const c = colorOptions.find((x) => x.id === state.colore);
                  if (c) setPreview({ src: c.image, label: c.label });
                }}
              >
                <Image
                  src={colorOptions.find((c) => c.id === state.colore)!.image}
                  alt={colorOptions.find((c) => c.id === state.colore)!.label}
                  fill
                  className="object-cover"
                />
              </button>
            </div>
          )}
          <p className="mt-4 text-xs text-muted">
            Modulo pronto per adapter preview avanzata/3D (non implementato in
            Fase 1).
          </p>
          <Link href="/restauro" className="mt-3 block text-xs text-bordeaux underline">
            Restauro e grafiche speciali →
          </Link>
        </aside>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Anteprima materiale"
        >
          <div
            className="max-w-md rounded-xl bg-white p-4 shadow-soft"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image src={preview.src} alt={preview.label} fill className="object-cover" />
            </div>
            <p className="mt-3 font-medium text-night">{preview.label}</p>
            <p className="text-sm text-muted">Clicca fuori per chiudere</p>
          </div>
        </div>
      )}
    </div>
  );
}

function ColorGrid({
  colors,
  selected,
  onSelect,
  onPreview,
}: {
  colors: { id: string; label: string; image: string }[];
  selected: string | null;
  onSelect: (id: string) => void;
  onPreview: (p: { src: string; label: string }) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {colors.map((c) => (
        <div key={c.id} className="relative">
          <button
            type="button"
            onClick={() => onSelect(c.id)}
            className={cn(
              "w-full overflow-hidden rounded-lg border text-left",
              selected === c.id
                ? "border-bordeaux ring-1 ring-bordeaux"
                : "border-night/10",
            )}
          >
            <div className="relative aspect-square">
              <Image src={c.image} alt={c.label} fill className="object-cover" />
            </div>
            <p className="p-2 text-xs font-medium text-night">{c.label}</p>
          </button>
          <button
            type="button"
            className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 shadow"
            aria-label={`Ingrandisci ${c.label}`}
            onClick={() => onPreview({ src: c.image, label: c.label })}
          >
            <ZoomIn className="h-4 w-4 text-night" />
          </button>
        </div>
      ))}
    </div>
  );
}

function Row({
  label,
  value,
  strong,
  accent,
}: {
  label: string;
  value: string;
  strong?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={cn("text-muted", strong && "font-semibold text-night")}>{label}</dt>
      <dd
        className={cn(
          "tabular-nums text-night",
          strong && "text-lg font-semibold text-bordeaux",
          accent && "text-green-700",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
