import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f3efe8]">
      <div className="border-b border-amber-300 bg-amber-100 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-amber-950">
        Demo back-office — dati mock, nessun database reale
      </div>
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 md:px-6">
        <aside className="hidden w-52 shrink-0 md:block">
          <p className="font-display text-lg text-night">Admin demo</p>
          <nav className="mt-4 space-y-1 text-sm">
            <Link href="/admin" className="block rounded-md px-3 py-2 hover:bg-white">
              Dashboard
            </Link>
            <Link
              href="/admin/ordini"
              className="block rounded-md px-3 py-2 hover:bg-white"
            >
              Ordini
            </Link>
            <Link href="/" className="block rounded-md px-3 py-2 text-muted hover:bg-white">
              ← Torna al sito
            </Link>
          </nav>
          <div className="mt-8 rounded-md border border-night/10 bg-white p-3 text-xs text-muted">
            Ruoli (solo UI): admin · operatore · cliente. RLS reale in Fase 2.
          </div>
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
