"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { mockRegister } from "@/lib/mocks/auth";

export default function RegistratiPage() {
  const router = useRouter();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    mockRegister(name, email);
    router.push("/area-personale");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">
        Auth mock
      </p>
      <h1 className="mt-2 font-display text-3xl text-night">Registrati</h1>
      <p className="mt-2 text-sm text-muted">
        Creazione account simulata in localStorage. Nessuna email reale inviata.
      </p>
      <form
        onSubmit={onSubmit}
        className="mt-8 space-y-3 rounded-xl border border-night/10 bg-white/70 p-6"
      >
        <label className="block text-sm">
          <span className="text-muted">Nome e cognome</span>
          <input
            name="name"
            required
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Email</span>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">Password (ignorata in mock)</span>
          <input
            name="password"
            type="password"
            className="mt-1 w-full rounded-md border border-night/15 px-3 py-2"
          />
        </label>
        <Button type="submit" className="w-full">
          Crea account
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Hai già un account?{" "}
        <Link href="/accedi" className="text-bordeaux underline">
          Accedi
        </Link>
      </p>
    </div>
  );
}
