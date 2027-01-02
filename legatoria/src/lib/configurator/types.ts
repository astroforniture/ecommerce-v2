import type {
  BindingId,
  CoverId,
  IncisionId,
  MaterialId,
  PaperId,
} from "./catalog";

export type ConfiguratorState = {
  step: number;
  copertina: CoverId | null;
  materiale: MaterialId | null;
  colore: string | null;
  incisione: IncisionId | null;
  interni: PaperId | null;
  rilegatura: BindingId | null;
  facciate: number;
  copie: number;
  files: { name: string; size: number }[];
  savedAt: string | null;
};

export type CheckoutConfig = {
  copertina: CoverId;
  materiale: MaterialId | null;
  colore: string | null;
  incisione: IncisionId | null;
  interni: PaperId;
  rilegatura: BindingId;
  facciate: number;
  copie: number;
  totale: number;
  spedizione: number;
  sconto: string;
};

export const INITIAL_STATE: ConfiguratorState = {
  step: 1,
  copertina: "rigida",
  materiale: null,
  colore: null,
  incisione: null,
  interni: null,
  rilegatura: null,
  facciate: 50,
  copie: 1,
  files: [],
  savedAt: null,
};

export const STEP_META = [
  {
    n: 1,
    title: "Copertina",
    description: "Scegli il tipo di copertina",
  },
  {
    n: 2,
    title: "Materiale",
    description: "Materiale e colore",
  },
  {
    n: 3,
    title: "Stampa e Carta",
    description: "Qualità di stampa certificata Canon ImagePress",
  },
  {
    n: 4,
    title: "Rilegatura",
    description: "Metodo di rilegatura",
  },
  {
    n: 5,
    title: "Dettagli",
    description: "Copie e file PDF",
  },
] as const;
