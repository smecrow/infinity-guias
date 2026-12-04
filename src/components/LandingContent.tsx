import type { LucideIcon } from "lucide-react";
import { ArrowRight, Clapperboard, Gauge, Gift, HeartPulse, Smartphone, Tv } from "lucide-react";
import Link from "next/link";

const guides: Array<{
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}> = [
  {
    title: "Minha Infinity Go",
    description: "Consulte benefícios, faturas e informações do seu plano pelo aplicativo.",
    href: "/tutoriais/minhainfinitygo",
    icon: Smartphone,
  },
  {
    title: "ITTV Plus",
    description: "Acesse sua conta e assista aos canais disponíveis no ITTV Plus.",
    href: "/tutoriais/ittv-plus",
    icon: Tv,
  },
  {
    title: "Teste de velocidade",
    description: "Faça uma medição correta da conexão no computador ou celular.",
    href: "/tutoriais/speedtest",
    icon: Gauge,
  },
  {
    title: "WatchTV",
    description: "Ative seu cadastro e crie sua conta para assistir pelo Watch Brasil.",
    href: "/tutoriais/watchtv",
    icon: Clapperboard,
  },
  {
    title: "Clube InfinityGO",
    description: "Ative o clube de vantagens e aproveite descontos, livros e revistas do seu plano.",
    href: "/tutoriais/clube-infinitygo",
    icon: Gift,
  },
  {
    title: "MediQuo",
    description: "Ative seu benefício de telessaúde pelo CPF e acesse consultas online.",
    href: "/tutoriais/mediquo",
    icon: HeartPulse,
  },
];

export default function LandingContent() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8">
      <header className="animate-fade-up mb-12 max-w-3xl">
        <p className="mb-3 text-sm font-bold uppercase text-primary">Central de ajuda InfinityGO</p>
        <h1 className="mb-5 text-4xl font-extrabold leading-tight text-foreground md:text-5xl">
          Guias dos seus serviços em um só lugar
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Encontre instruções diretas para instalar aplicativos, acessar benefícios e verificar sua conexão.
        </p>
      </header>

      <section aria-labelledby="guides-title">
        <h2 id="guides-title" className="mb-6 text-2xl font-bold">Escolha um guia</h2>
        <div className="stagger-children grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {guides.map(({ title, description, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-64 flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon aria-hidden="true" size={26} />
              </div>
              <h3 className="mb-3 text-xl font-bold text-card-foreground">{title}</h3>
              <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">{description}</p>
              <span className="inline-flex items-center gap-2 font-bold text-primary">
                Ver tutorial
                <ArrowRight aria-hidden="true" size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
