import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="animate-fade-up max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-xl sm:p-12">
        <SearchX aria-hidden="true" className="mx-auto mb-6 text-primary" size={52} />
        <h1 className="mb-4 text-4xl font-bold">Página não encontrada</h1>
        <p className="mb-8 text-lg text-muted-foreground">O endereço informado não corresponde a um guia disponível.</p>
        <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20">
          <ArrowLeft aria-hidden="true" size={19} /> Voltar aos guias
        </Link>
      </div>
    </main>
  );
}
