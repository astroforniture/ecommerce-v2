"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b backdrop-blur-md",
        isHome
          ? "border-white/10 bg-night/80 text-white"
          : "border-bordeaux/10 bg-paper/90 text-night",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="group min-w-0">
          <span
            className={cn(
              "font-display text-xl tracking-tight md:text-2xl",
              isHome ? "text-white" : "text-night",
            )}
          >
            {SITE.brand}
          </span>
          <span
            className={cn(
              "mt-0.5 block text-[11px] uppercase tracking-[0.18em]",
              isHome ? "text-white/70" : "text-muted",
            )}
          >
            Rilegatura artigianale · Mantova
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition",
                  isHome
                    ? active
                      ? "bg-white/15 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                    : active
                      ? "bg-bordeaux/10 text-bordeaux"
                      : "text-night/80 hover:bg-night/5 hover:text-night",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/accedi"
            className={cn(
              "ml-2 inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm",
              isHome
                ? "border border-white/25 text-white hover:bg-white/10"
                : "border border-night/15 text-night hover:bg-white",
            )}
          >
            <UserRound className="h-4 w-4" />
            Area
          </Link>
        </nav>

        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden",
            isHome ? "bg-white/10 text-white" : "bg-night/5 text-night",
          )}
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          className={cn(
            "border-t px-4 py-3 md:hidden",
            isHome ? "border-white/10 bg-night" : "border-bordeaux/10 bg-paper",
          )}
        >
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium",
                  isHome ? "text-white" : "text-night",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/accedi"
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium",
                isHome ? "text-white" : "text-night",
              )}
            >
              Accedi / Area personale
            </Link>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-md px-3 py-2 text-xs uppercase tracking-wide",
                isHome ? "text-white/60" : "text-muted",
              )}
            >
              Demo back-office
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
