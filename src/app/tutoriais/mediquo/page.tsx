"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, UserPlus, UserCheck } from "lucide-react";
import { TutorialStep } from "@/components/tutorial/TutorialStep";

type TutorialTab = "primeiro-acesso" | "ja-possui-cadastro";

const validTabs: TutorialTab[] = ["primeiro-acesso", "ja-possui-cadastro"];

const linkClassName = "font-bold text-primary hover:underline";

function MediQuoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") as TutorialTab | null;
  const activeTab = requestedTab && validTabs.includes(requestedTab) ? requestedTab : "primeiro-acesso";

  const selectTab = (tab: TutorialTab) => {
    router.push(`/tutoriais/mediquo?tab=${tab}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const stepsPrimeiroAcesso = [
    {
      text: (
        <>
          Para usar o MediQuo, você precisa do aplicativo <strong>Minha Infinity Go</strong> no celular. Se ainda não
          tem, veja{" "}
          <Link href="/tutoriais/minhainfinitygo" className={linkClassName}>
            como instalar o Minha Infinity Go
          </Link>
          .
        </>
      ),
    },
    {
      text: (
        <>
          Abra o Minha Infinity Go e toque em <strong>Pra você</strong>, na parte de baixo da tela. Em seguida, na seção
          &quot;Saúde e Bem-Estar&quot;, toque no ícone <strong>MediQuo</strong>.
        </>
      ),
      image: "/tutoriais/mediquo/primeiro-acesso/1.webp",
    },
    {
      text: (
        <>
          Ao tocar no ícone do MediQuo, o app confirma que o plano possui acesso ao serviço. Toque em{" "}
          <strong>Baixar o app</strong> e instale o aplicativo do MediQuo no seu celular.
        </>
      ),
      image: "/tutoriais/mediquo/primeiro-acesso/2.webp",
    },
    { text: 'Na tela Ativar Plano Premium, toque em "TENHO UM CÓDIGO DE ATIVAÇÃO".', image: "/tutoriais/mediquo/primeiro-acesso/3.webp" },
    {
      text: (
        <>
          No campo do código, informe o CPF do titular e toque em <strong>Validar</strong>. Confira os dados e toque em{" "}
          <strong>Confirmar</strong> para concluir a ativação.
        </>
      ),
    },
  ];

  const stepsJaPossuiCadastro = [
    { text: "Abra o aplicativo e toque no ícone de Perfil, no canto inferior direito." },
    { text: 'No menu, selecione "Ativar Plano Premium".', image: "/tutoriais/mediquo/ja-possui-cadastro/2.webp" },
    { text: 'Na tela seguinte, toque em "TENHO UM CÓDIGO DE ATIVAÇÃO".', image: "/tutoriais/mediquo/ja-possui-cadastro/3.webp" },
    { text: "Digite o seu CPF, confira os dados e confirme a ativação." },
  ];

  const currentSteps = activeTab === "primeiro-acesso" ? stepsPrimeiroAcesso : stepsJaPossuiCadastro;

  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="group mb-8 inline-flex items-center rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
          <ArrowLeft aria-hidden="true" className="mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar ao início
        </Link>
        
        <header className="animate-fade-up mb-12 text-center">
          <h1 className="mb-4 text-4xl font-extrabold leading-tight text-foreground lg:text-5xl">Como usar o MediQuo</h1>
          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground">
            Ative seu benefício de telessaúde pelo CPF e acesse consultas online.
          </p>
        </header>
        
        <div className="mb-10 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => selectTab("primeiro-acesso")}
            className={`flex items-center rounded-xl px-4 py-3 font-medium transition-colors ${activeTab === "primeiro-acesso" ? "bg-primary text-primary-foreground shadow-md" : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary"}`}
          >
            <UserPlus className="mr-2 h-5 w-5" />
            Primeiro acesso
          </button>
          <button
            type="button"
            onClick={() => selectTab("ja-possui-cadastro")}
            className={`flex items-center rounded-xl px-4 py-3 font-medium transition-colors ${activeTab === "ja-possui-cadastro" ? "bg-primary text-primary-foreground shadow-md" : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary"}`}
          >
            <UserCheck className="mr-2 h-5 w-5" />
            Já possui cadastro
          </button>
        </div>

        <div className="mx-auto max-w-2xl animate-fade-up" key={activeTab}>
          {currentSteps.map((step, index) => (
            <TutorialStep
              key={`${activeTab}-${index}`}
              number={index + 1}
              text={step.text}
              imageSrc={step.image}
              isLast={index === currentSteps.length - 1}
            />
          ))}

          {activeTab === "primeiro-acesso" ? (
            <aside className="mt-8 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-6 text-blue-900 shadow-sm dark:bg-blue-950/30 dark:text-blue-100">
              <strong>Dica:</strong> Se o campo não aceitar pontos ou traços, digite somente os 11 números do CPF.
            </aside>
          ) : (
            <aside className="mt-8 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-6 text-blue-900 shadow-sm dark:bg-blue-950/30 dark:text-blue-100">
              <strong>Dica:</strong> Antes de confirmar, verifique se todos os números do CPF foram digitados corretamente.
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}

export default function MediQuoTutorial() {
  return (
    <Suspense fallback={<div className="min-h-screen px-4 pt-24 text-center text-muted-foreground">Carregando tutorial...</div>}>
      <MediQuoContent />
    </Suspense>
  );
}
