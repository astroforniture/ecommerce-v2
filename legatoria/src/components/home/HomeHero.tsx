"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/lib/site";

export function HomeHero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-night text-white">
      <Image
        src="/images/hero-tesi-blu.jpg"
        alt="Tesi di laurea rilegata in blu con copertina rigida"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/70 to-night/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/30" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 md:justify-center md:px-6 md:pb-24 md:pt-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-display text-4xl leading-none tracking-tight text-white drop-shadow md:text-6xl lg:text-7xl">
            {SITE.brand}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Calcolo prezzo in meno di 30 secondi
          </p>
          <h1 className="mt-4 font-display text-2xl leading-snug text-white/95 md:text-3xl lg:text-[2.15rem]">
            Stampa e rilegatura tesi a Mantova e online
          </h1>
          <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">
            Configura la tua tesi online, scopri subito il prezzo e scegli
            ritiro a Mantova o spedizione in tutta Italia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/configura"
              className="inline-flex h-12 items-center rounded-md bg-bordeaux px-6 text-sm font-semibold text-white shadow-soft hover:bg-bordeaux-deep"
            >
              Calcola prezzo in 30 secondi
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
                "Ciao, vorrei un preventivo per stampare e rilegare la mia tesi",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-md border border-white/30 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
            >
              Aiuto su WhatsApp
            </a>
          </div>
          <p className="mt-5 text-sm text-white/55">
            Nessuna registrazione · Nessun impegno · Assistenza WhatsApp
          </p>
        </motion.div>
      </div>
    </section>
  );
}
