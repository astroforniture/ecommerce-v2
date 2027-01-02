"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const KEY = "cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  function choose(value: "necessary" | "all") {
    localStorage.setItem(KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-night/10 bg-white/95 p-4 shadow-soft backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-sm text-muted">
          Utilizziamo cookie tecnici necessari e, con il tuo consenso, cookie
          analitici per migliorare l&apos;esperienza. I dati non vengono
          venduti a terzi.{" "}
          <Link href="/cookie" className="underline underline-offset-2">
            Leggi la Cookie Policy
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => choose("necessary")}>
            Solo necessari
          </Button>
          <Button size="sm" onClick={() => choose("all")}>
            Accetta tutti
          </Button>
        </div>
      </div>
    </div>
  );
}
