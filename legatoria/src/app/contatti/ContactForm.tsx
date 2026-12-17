"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { mockSendEmail } from "@/lib/mocks/services";

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nome = String(data.get("nome") || "");
    const email = String(data.get("email") || "");
    const messaggio = String(data.get("messaggio") || "");
    if (!nome || !email || !messaggio) {
      setStatus("Compila i campi obbligatori.");
      return;
    }
    setLoading(true);
    await mockSendEmail({
      to: "info@astro-forniture.it",
      subject: `Contatto web — ${nome}`,
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    setLoading(false);
    setStatus("Messaggio inviato in modalità mock. Ti risponderemo entro 24 ore.");
    e.currentTarget.reset();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-night/10 bg-white/70 p-6 shadow-soft"
    >
      <h2 className="font-display text-xl text-night">Invia un messaggio</h2>
      <p className="mt-1 text-sm text-muted">
        Compila il form e ti risponderemo entro 24 ore
      </p>
      <div className="mt-5 space-y-3">
        <label className="block text-sm">
          <span className="text-muted">Nome e Cognome *</span>
          <input
            name="nome"
            required
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="Il tuo nome completo"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Telefono</span>
          <input
            name="telefono"
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="+39 123 456 7890"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Email *</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="tua@email.com"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Messaggio *</span>
          <textarea
            name="messaggio"
            required
            className="mt-1 min-h-32 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="Descrivi la tua richiesta o le tue esigenze di rilegatura..."
          />
        </label>
      </div>
      <Button type="submit" className="mt-5" disabled={loading}>
        {loading ? "Invio…" : "Invia messaggio"}
      </Button>
      {status && <p className="mt-3 text-sm text-bordeaux">{status}</p>}
    </form>
  );
}
