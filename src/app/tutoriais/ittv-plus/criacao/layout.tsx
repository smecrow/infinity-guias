import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Ativar conta ITTV Plus",
  description: "Passo a passo para criar e ativar sua conta ITTV Plus pelo Minha Infinity Go.",
  alternates: { canonical: "/tutoriais/ittv-plus/criacao" },
};

export default function IttvPlusCriacaoLayout({ children }: { children: ReactNode }) {
  return children;
}
