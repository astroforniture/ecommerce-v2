import Link from "next/link";
import { NAV, SECONDARY_NAV, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-night/10 bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <p className="font-display text-2xl">{SITE.brand}</p>
          <p className="mt-2 text-sm text-white/70">{SITE.tagline}</p>
          <p className="mt-4 text-sm text-white/60">{SITE.legalName}</p>
          <p className="text-sm text-white/60">P.IVA {SITE.vat}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Navigazione
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            {SECONDARY_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contatti
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            <li>
              {SITE.shop.address}
              <br />
              {SITE.shop.city}
            </li>
            <li>
              Tel{" "}
              <a href={SITE.shop.phoneHref} className="hover:text-white">
                {SITE.shop.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>
              WhatsApp{" "}
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                className="hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                {SITE.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
          <p>© {new Date().getFullYear()} {SITE.legalName}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/termini-condizioni" className="hover:text-white/80">
              Termini e Condizioni
            </Link>
            <Link href="/privacy" className="hover:text-white/80">
              Privacy
            </Link>
            <Link href="/cookie" className="hover:text-white/80">
              Cookie
            </Link>
            <Link href="/admin" className="hover:text-white/80">
              Demo admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
