import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Imagina Só",
  description: "Instale o Imagina Só e acesse o aplicativo pelo parceiro InfinityGO.",
  alternates: { canonical: "/tutoriais/imagina-so" },
};

export default function ImaginaSoLayout({ children }: { children: ReactNode }) {
  return children;
}
