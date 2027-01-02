"use client";

import { SITE } from "@/lib/site";

export function WhatsAppFloat() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    "Ciao, vorrei un preventivo per stampa e rilegatura tesi",
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1f6b46] px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-[#185538] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f6b46]"
      aria-label="Assistenza WhatsApp"
    >
      <span className="hidden sm:inline">Serve aiuto?</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
