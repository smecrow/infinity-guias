import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Teste de velocidade",
  description: "Veja como medir corretamente a velocidade da conexão no computador, Android ou iOS.",
  alternates: { canonical: "/tutoriais/speedtest" },
};

export default function SpeedtestLayout({ children }: { children: ReactNode }) {
  return children;
}
