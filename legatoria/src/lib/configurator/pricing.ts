import {
  BINDINGS,
  COVERS,
  MATERIALS,
  PAPERS,
  SHIPPING_FIXED,
  type BindingId,
  type CoverId,
  type MaterialId,
  type PaperId,
} from "./catalog";

export type PriceInput = {
  copertina: CoverId | null;
  materiale: MaterialId | null;
  interni: PaperId | null;
  rilegatura: BindingId | null;
  facciate: number;
  copie: number;
};

export type PriceBreakdown = {
  perCopia: number;
  cover: number;
  material: number;
  binding: number;
  interiors: number;
  subtotale: number;
  scontoPercent: number;
  scontoImporto: number;
  spedizione: number;
  totale: number;
};

export function discountPercent(copie: number): number {
  if (copie >= 4) return 15;
  if (copie === 3) return 10;
  if (copie === 2) return 5;
  return 0;
}

/** Formula recuperata dal bundle live e verificata con esempi reali. */
export function calculatePrice(input: PriceInput): PriceBreakdown {
  const cover = COVERS.find((c) => c.id === input.copertina)?.price ?? 0;
  const material =
    input.copertina === "rigida"
      ? (MATERIALS.find((m) => m.id === input.materiale)?.price ?? 0)
      : 0;
  const binding = BINDINGS.find((b) => b.id === input.rilegatura)?.price ?? 0;
  const paperPrice =
    PAPERS.find((p) => p.id === input.interni)?.pricePerFace ?? 0;
  const interiors = paperPrice * (input.facciate || 0);
  const perCopia = cover + material + binding + interiors;
  const copie = Math.max(1, input.copie || 1);
  const subtotale = perCopia * copie;
  const scontoPercent = discountPercent(copie);
  const scontoImporto = subtotale * (scontoPercent / 100);
  const spedizione = SHIPPING_FIXED;
  const totale = subtotale - scontoImporto + spedizione;

  return {
    perCopia,
    cover,
    material,
    binding,
    interiors,
    subtotale,
    scontoPercent,
    scontoImporto,
    spedizione,
    totale,
  };
}
