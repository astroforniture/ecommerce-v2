import Link from "next/link";
import { DEMO_ORDERS, mockSupabaseStatus } from "@/lib/mocks/services";
import { formatEuro } from "@/lib/utils";

export default function AdminDashboardPage() {
  const supabase = mockSupabaseStatus();
  const open = DEMO_ORDERS.filter((o) => o.status !== "completato").length;

  return (
    <div>
      <h1 className="font-display text-3xl text-night">Dashboard</h1>
      <p className="mt-2 text-sm text-muted">
        Panoramica demo — {supabase.mode} ({supabase.note})
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Ordini demo", value: String(DEMO_ORDERS.length) },
          { label: "Aperti / in lavorazione", value: String(open) },
          { label: "Stripe / Resend", value: "Mock" },
        ].map((c) => (
          <div
            key={c.label}
            className="rounded-xl border border-night/10 bg-white p-5 shadow-soft"
          >
            <p className="text-xs uppercase tracking-wide text-muted">{c.label}</p>
            <p className="mt-2 font-display text-3xl text-night">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl border border-night/10 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-night">Ultimi ordini</h2>
          <Link href="/admin/ordini" className="text-sm text-bordeaux underline">
            Vedi tutti
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-night/10">
          {DEMO_ORDERS.map((o) => (
            <li key={o.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <div>
                <Link href={`/admin/ordini/${o.id}`} className="font-medium text-night hover:underline">
                  {o.id}
                </Link>
                <p className="text-muted">{o.customerName}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatEuro(o.totale)}</p>
                <p className="capitalize text-muted">{o.status.replaceAll("_", " ")}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
