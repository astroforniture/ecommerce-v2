import Link from "next/link";
import { notFound } from "next/navigation";
import { DEMO_ORDERS } from "@/lib/mocks/services";
import { formatEuro } from "@/lib/utils";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = DEMO_ORDERS.find((o) => o.id === id);
  if (!order) notFound();

  return (
    <div>
      <Link href="/admin/ordini" className="text-sm text-bordeaux hover:underline">
        ← Torna agli ordini
      </Link>
      <h1 className="mt-3 font-display text-3xl text-night">{order.id}</h1>
      <p className="mt-1 text-sm text-amber-800">
        Stub dettaglio — dati mock, non collegati a Stripe/DB.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-night/10 bg-white p-5">
          <h2 className="font-display text-xl text-night">Cliente</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Nome</dt>
              <dd>{order.customerName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Email</dt>
              <dd>{order.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Creato</dt>
              <dd>{new Date(order.createdAt).toLocaleString("it-IT")}</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-xl border border-night/10 bg-white p-5">
          <h2 className="font-display text-xl text-night">Ordine</h2>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Configurazione</dt>
              <dd className="max-w-[60%] text-right">{order.configSummary}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Stato</dt>
              <dd className="capitalize">{order.status.replaceAll("_", " ")}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Totale</dt>
              <dd className="font-semibold text-bordeaux">
                {formatEuro(order.totale)}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
