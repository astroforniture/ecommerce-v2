/** Mock Stripe / Resend / Supabase / upload — nessun servizio reale. */

export type MockOrder = {
  id: string;
  customerName: string;
  email: string;
  totale: number;
  status: "in_attesa" | "in_lavorazione" | "spedito" | "completato";
  createdAt: string;
  configSummary: string;
};

export const DEMO_ORDERS: MockOrder[] = [
  {
    id: "ORD-DEMO-1001",
    customerName: "Mario Rossi",
    email: "mario.rossi@example.com",
    totale: 64.5,
    status: "in_lavorazione",
    createdAt: "2026-03-01T10:00:00Z",
    configSummary: "Rigida · Ecopelle Rosso · Filo refe · 1 copia",
  },
  {
    id: "ORD-DEMO-1002",
    customerName: "Laura Bianchi",
    email: "laura.bianchi@example.com",
    totale: 116.25,
    status: "in_attesa",
    createdAt: "2026-03-02T14:30:00Z",
    configSummary: "Rigida · Similpelle Blu · Filo refe · 2 copie (−5%)",
  },
  {
    id: "ORD-DEMO-1003",
    customerName: "Studio Verdi",
    email: "studio@example.com",
    totale: 39.5,
    status: "completato",
    createdAt: "2026-02-20T09:15:00Z",
    configSummary: "Cartoncino Blu · Brossura · 1 copia",
  },
];

export async function mockCreateCheckoutSession(input: {
  totale: number;
  email: string;
}): Promise<{ orderId: string; checkoutUrl: string; mock: true }> {
  await delay(600);
  const orderId = `ORD-MOCK-${Date.now()}`;
  return {
    orderId,
    checkoutUrl: `/checkout/esito?demo=1&orderId=${orderId}&email=${encodeURIComponent(input.email)}&totale=${input.totale}`,
    mock: true,
  };
}

export async function mockSendEmail(input: {
  to: string;
  subject: string;
  body: string;
}): Promise<{ ok: true; mock: true; logged: string }> {
  await delay(400);
  const logged = `[MOCK RESEND] to=${input.to} subject=${input.subject}`;
  console.info(logged, input.body.slice(0, 120));
  return { ok: true, mock: true, logged };
}

export async function mockUploadPdf(
  file: File,
  onProgress: (pct: number) => void,
): Promise<{ ok: true; mock: true; path: string }> {
  for (let p = 0; p <= 100; p += 20) {
    onProgress(p);
    await delay(120);
  }
  return {
    ok: true,
    mock: true,
    path: `mock://uploads/${file.name}`,
  };
}

export function mockSupabaseStatus() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("YOUR_PROJECT"),
  );
  return {
    configured,
    mode: configured ? "live-ready" : "mock",
    note: "Fase 1: Auth/Storage/DB simulati in browser (localStorage).",
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
