"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { mockLogin } from "@/lib/mocks/auth";

export default function AccediPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    if (!email) {
      setError("Inserisci un'email.");
      return;
    }
    mockLogin(email);
    router.push("/area-personale");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">
        Auth mock
      </p>
      <h1 className="mt-2 font-display text-3xl text-night">Accedi</h1>
      <p className="mt-2 text-sm text-muted">
        Autenticazione simulata (nessun Supabase reale in Fase 1). Usa un
        indirizzo con &quot;admin&quot; per ruolo admin demo.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-3 rounded-xl border border-night/10 bg-white/70 p-6">
        <label className="block text-sm">
          <span className="text-muted">Email</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="cliente@example.com"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Password (ignorata in mock)</span>
          <input
            name="password"
            type="password"
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
            placeholder="••••••••"
          />
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <Button type="submit" className="w-full">
          Accedi
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Non hai un account?{" "}
        <Link href="/registrati" className="text-bordeaux underline">
          Registrati
        </Link>
      </p>
    </div>
  );
}
