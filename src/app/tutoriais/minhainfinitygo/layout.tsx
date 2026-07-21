import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Minha Infinity Go",
  description: "Instale o Minha Infinity Go e consulte faturas, benefícios e desbloqueio de confiança.",
  alternates: { canonical: "/tutoriais/minhainfinitygo" },
};

export default function MinhaInfinityGoLayout({ children }: { children: ReactNode }) {
  return children;
}
