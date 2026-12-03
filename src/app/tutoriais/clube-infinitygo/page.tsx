import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { TutorialStep } from "@/components/tutorial/TutorialStep";

export const metadata: Metadata = {
  title: "Clube InfinityGO",
  description: "Aprenda a ativar o Clube InfinityGO e aproveitar descontos, livros e revistas incluídos no seu plano.",
  alternates: { canonical: "/tutoriais/clube-infinitygo" },
};

const linkClassName = "font-bold text-primary hover:underline";

const steps = [
  <>
    Para usar o Clube InfinityGO, você precisa do aplicativo <strong>Minha Infinity Go</strong> no celular. Se ainda não
    tem, veja{" "}
    <Link href="/tutoriais/minhainfinitygo" className={linkClassName}>
      como instalar o Minha Infinity Go
    </Link>
    .
  </>,
  <>
    Abra o Minha Infinity Go e toque em <strong>Pra você</strong>, na parte de baixo da tela. Em seguida, na seção
    &quot;Leitura, Educação e Vantagens&quot;, toque em <strong>Clube Infinity</strong>.
  </>,
  <>
    Toque em <strong>Baixar o app</strong> e instale o aplicativo do Clube InfinityGO no seu celular.
  </>,
  <>
    Abra o aplicativo do Clube e toque em <strong>Registro</strong>. Depois, toque em{" "}
    <strong>CPF/CNPJ Vinculado</strong> e digite o CPF ou CNPJ do titular do plano, ou seja, de quem está no nome do
    contrato com a InfinityGO.
  </>,
  <>
    O aplicativo vai mostrar os benefícios liberados para você. Complete o cadastro com os seus dados pessoais, como o
    seu nome, para concluir o registro.
  </>,
  <>
    Pronto! Esta é a tela principal do Clube. Aqui você encontra descontos exclusivos em restaurantes, lojas e
    farmácias parceiras. Para procurar um desconto, use a busca <strong>Qual vantagem você quer hoje?</strong>.
  </>,
  <>
    Na aba <strong>Produtos</strong>, na parte de baixo da tela, você encontra os outros serviços incluídos no seu
    plano, como descontos em compras on-line, lojas físicas e cinema, além de livros digitais e revistas.
  </>,
];

export default function ClubeInfinityGoTutorial() {
  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="group mb-8 inline-flex items-center rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar ao início
        </Link>

        <header className="animate-fade-up mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">Clube de vantagens</p>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-foreground lg:text-5xl">
            Como usar o Clube InfinityGO
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
            Ative seu acesso ao clube de vantagens e aproveite descontos em lojas parceiras, cinema, livros e revistas.
          </p>
        </header>

        <div className="mx-auto max-w-2xl">
          {steps.map((text, index) => (
            <TutorialStep
              key={index}
              number={index + 1}
              text={text}
              imageSrc={`/tutoriais/clube-infinitygo/${index + 1}.webp`}
              isLast={index === steps.length - 1}
            />
          ))}

          <aside className="animate-fade-up ml-4 rounded-3xl border border-border bg-muted/30 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <Info aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={24} />
              <p className="font-medium leading-relaxed text-muted-foreground">
                Os benefícios disponíveis variam conforme o seu plano. Em caso de dúvida,{" "}
                <Link href="/contato" className={linkClassName}>
                  fale com a InfinityGO
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
