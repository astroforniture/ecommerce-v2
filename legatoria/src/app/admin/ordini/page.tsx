import Link from "next/link";
import { DEMO_ORDERS } from "@/lib/mocks/services";
import { formatEuro } from "@/lib/utils";

export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-night">Ordini</h1>
      <p className="mt-2 text-sm text-muted">Elenco stub con dati chiaramente demo.</p>
      <div className="mt-6 overflow-x-auto rounded-xl border border-night/10 bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-night/10 bg-paper/80 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Config</th>
              <th className="px-4 py-3">Stato</th>
              <th className="px-4 py-3">Totale</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_ORDERS.map((o) => (
              <tr key={o.id} className="border-b border-night/5">
                <td className="px-4 py-3">
                  <Link href={`/admin/ordini/${o.id}`} className="font-medium text-bordeaux hover:underline">
                    {o.id}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <div>{o.customerName}</div>
                  <div className="text-xs text-muted">{o.email}</div>
                </td>
                <td className="px-4 py-3 text-muted">{o.configSummary}</td>
                <td className="px-4 py-3 capitalize">
                  {o.status.replaceAll("_", " ")}
                </td>
                <td className="px-4 py-3 font-medium">{formatEuro(o.totale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
