"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getMockUser, mockLogout, type MockUser } from "@/lib/mocks/auth";

export default function AreaPersonalePage() {
  const [user, setUser] = useState<MockUser | null>(null);

  useEffect(() => {
    setUser(getMockUser());
  }, []);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-night">Area personale</h1>
        <p className="mt-3 text-muted">
          Accedi per vedere lo stato mock del tuo account.
        </p>
        <Link
          href="/accedi"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-bordeaux px-5 text-sm font-semibold text-white"
        >
          Accedi
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">
        Demo dati mock
      </p>
      <h1 className="mt-2 font-display text-3xl text-night">Area personale</h1>
      <div className="mt-8 rounded-xl border border-night/10 bg-white/70 p-6">
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Nome</dt>
            <dd className="font-medium text-night">{user.name}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Email</dt>
            <dd className="font-medium text-night">{user.email}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Ruolo (UI)</dt>
            <dd className="font-medium capitalize text-night">{user.role}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-muted">
          Ordini e configurazioni salvate saranno collegati a Supabase in Fase
          2. Qui vedi solo lo stub dell&apos;area personale.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/configura"
            className="inline-flex h-10 items-center rounded-md bg-night px-4 text-sm font-semibold text-white"
          >
            Nuova configurazione
          </Link>
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="inline-flex h-10 items-center rounded-md border border-night/15 px-4 text-sm font-semibold"
            >
              Vai al back-office demo
            </Link>
          )}
          <Button
            variant="outline"
            onClick={() => {
              mockLogout();
              setUser(null);
            }}
          >
            Esci
          </Button>
        </div>
      </div>
    </div>
  );
}
