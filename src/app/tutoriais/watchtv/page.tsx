import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BadgeAlert, CheckCircle2, ExternalLink } from "lucide-react";
import { TutorialStep } from "@/components/tutorial/TutorialStep";

export const metadata: Metadata = {
  title: "WatchTV",
  description: "Aprenda a ativar seu cadastro e criar sua conta no Watch Brasil.",
  alternates: { canonical: "/tutoriais/watchtv" },
};

const steps = [
  <>Abra o Google e pesquise por <strong>WatchTV</strong>.</>,
  <>
    Acesse o site da Watch Brasil pelo resultado da pesquisa ou entre diretamente em{" "}
    <a
      href="https://play.watch.tv.br/login"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
    >
      play.watch.tv.br/login
      <ExternalLink aria-hidden="true" className="h-4 w-4" />
    </a>.
  </>,
  <>Na tela de login, selecione <strong>Quero ter Watch Brasil</strong>.</>,
  <>No canto superior direito, abra o menu tocando no ícone de três linhas.</>,
  <>No menu, selecione <strong>Ativar conta</strong>.</>,
  <>
    Informe seu endereço de e-mail e selecione <strong>Enviar para o e-mail</strong>.
  </>,
  <>
    Abra a mensagem recebida no seu e-mail e selecione <strong>Ativar conta</strong>. Caso não encontre a mensagem,
    confira também as pastas de spam e lixo eletrônico.
  </>,
  <>Na página aberta pelo e-mail, selecione <strong>Ir para cadastro</strong>.</>,
  <>
    Crie um nome para o perfil, defina sua senha e selecione <strong>Ativar minha conta</strong>.
  </>,
  <>
    Tudo pronto! Sua conta foi ativada. Selecione <strong>Vamos começar</strong> para acessar o conteúdo e utilizar o aplicativo.
  </>,
];

export default function WatchTvTutorial() {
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
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-primary">WatchTV • Watch Brasil</p>
          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-foreground lg:text-5xl">
            Como ativar sua conta Watch Brasil
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
            Solicite a liberação do serviço à InfinityGO e conclua seu cadastro para assistir pelo aplicativo.
          </p>
        </header>

        <div className="mx-auto max-w-2xl">
          <aside className="animate-fade-up mb-12 rounded-3xl border border-primary/40 bg-primary/10 p-6 shadow-lg shadow-primary/5">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/20">
                <BadgeAlert aria-hidden="true" size={22} />
              </div>
              <div>
                <p className="mb-2 font-bold uppercase tracking-wide text-primary">Passo 0.1 — importante</p>
                <p className="text-base font-medium leading-relaxed text-foreground/90 md:text-lg">
                  Antes de começar, entre em contato com a InfinityGO para solicitar a ativação do seu cadastro.
                  Prossiga somente após receber nossa confirmação.
                </p>
              </div>
            </div>
          </aside>

          {steps.map((text, index) => (
            <TutorialStep
              key={index}
              number={index + 1}
              text={text}
              imageSrc={`/tutoriais/watchtv/${index + 1}.webp`}
              isLast={index === steps.length - 1}
            />
          ))}

          <aside className="animate-fade-up ml-4 rounded-3xl border border-border bg-muted/30 p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={24} />
              <p className="font-medium leading-relaxed text-muted-foreground">
                Depois de concluir o cadastro, use o mesmo e-mail e a senha criada para entrar no Watch Brasil.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
