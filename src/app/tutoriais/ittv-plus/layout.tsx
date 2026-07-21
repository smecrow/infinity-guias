import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ITTV Plus",
  description: "Aprenda a ativar e usar o ITTV Plus no computador, Android ou iOS.",
  alternates: { canonical: "/tutoriais/ittv-plus" },
};

export default function IttvPlusLayout({ children }: { children: ReactNode }) {
  return children;
}
