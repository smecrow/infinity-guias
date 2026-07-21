"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 pt-16">
      <div className="animate-fade-up max-w-lg rounded-3xl border border-border bg-card p-8 text-center shadow-xl sm:p-12">
        <TriangleAlert aria-hidden="true" className="mx-auto mb-6 text-primary" size={52} />
        <h1 className="mb-4 text-4xl font-bold">Não foi possível carregar esta página</h1>
        <p className="mb-8 text-lg text-muted-foreground">Tente novamente. Se o problema continuar, entre em contato com o suporte.</p>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20">
          <RotateCcw aria-hidden="true" size={19} /> Tentar novamente
        </button>
      </div>
    </main>
  );
}
