import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Esito pagamento (demo)",
  robots: { index: false, follow: false },
};

export default async function CheckoutEsitoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const orderId = String(sp.orderId || "ORD-DEMO");
  const email = String(sp.email || "");
  const totale = String(sp.totale || "");

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bordeaux">
        Demo / mock Stripe
      </p>
      <h1 className="mt-3 font-display text-3xl text-night">Ordine confermato!</h1>
      <p className="mt-4 text-muted">
        Il pagamento è stato simulato localmente. Nessun addebito reale.
      </p>
      <p className="mt-6 rounded-lg bg-white/70 p-4 text-sm text-night">
        Numero ordine: <strong>{orderId}</strong>
        {totale ? (
          <>
            <br />
            Totale: €{totale}
          </>
        ) : null}
        {email ? (
          <>
            <br />
            Email conferma mock: {email}
          </>
        ) : null}
      </p>
      <p className="mt-4 text-sm text-muted">
        Riceverai un&apos;email di conferma simulata. Ti contatteremo per la
        consegna dei file.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-bordeaux px-5 text-sm font-semibold text-white"
      >
        Torna alla Home
      </Link>
    </div>
  );
}
