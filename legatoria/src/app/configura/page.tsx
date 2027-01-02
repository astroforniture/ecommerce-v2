import type { Metadata } from "next";
import { ConfiguratorApp } from "@/components/configurator/ConfiguratorApp";

export const metadata: Metadata = {
  title: "Configura la tua tesi",
  description:
    "Configura stampa e rilegatura tesi: copertina, materiali, carta, rilegatura e copie. Preventivo in tempo reale.",
};

export default function ConfiguraPage() {
  return <ConfiguratorApp />;
}
