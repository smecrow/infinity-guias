"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ChevronRight, CreditCard, Lock, Star } from "lucide-react";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialStep } from "@/components/tutorial/TutorialStep";
import { useDetectedDevice } from "@/hooks/useDetectedDevice";

type TutorialTab = "main" | "desbloqueio" | "faturas" | "beneficios";

const validTabs: TutorialTab[] = ["main", "desbloqueio", "faturas", "beneficios"];

const androidMainTexts = [
  "Abra a loja de aplicativos do celular (Play Store).",
  'Toque em "Pesquisar" no canto inferior direito.',
  'Toque em "Pesquisar apps e jogos".',
  'Pesquise por "Minha Infinity Go".',
  'Toque em "Instalar".',
  'Após a instalação, toque em "Abrir".',
  'Caso ainda não tenha uma conta, toque em "Primeiro acesso?". Se já tiver, avance para o passo 9.',
  'Informe o e-mail, CPF ou CNPJ e telefone cadastrados no contrato e toque em "Continuar".',
  'Informe seu e-mail e senha e toque em "Entrar".',
];

const iosMainTexts = [
  "Abra a loja de aplicativos do celular (App Store).",
  'Toque em "Buscar" no canto inferior direito.',
  'Pesquise por "Minha Infinity Go".',
  'Toque em "Obter" ou no ícone de nuvem.',
  'Após a instalação, toque em "Abrir".',
  'Caso ainda não tenha uma conta, toque em "Primeiro acesso?". Se já tiver, avance para o passo 8.',
  'Informe o e-mail, CPF ou CNPJ e telefone cadastrados no contrato e toque em "Continuar".',
  'Informe seu e-mail e senha e toque em "Entrar".',
];

function TabBackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group mb-8 flex items-center rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
      <ArrowLeft aria-hidden="true" className="mr-2 transition-transform group-hover:-translate-x-1" />
      Voltar ao tutorial principal
    </button>
  );
}

function MinhaInfinityGoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab") as TutorialTab | null;
  const activeTab = requestedTab && validTabs.includes(requestedTab) ? requestedTab : "main";
  const [device, setDevice] = useDetectedDevice("android");
  const os = device === "ios" ? "ios" : "android";

  const selectTab = (tab: TutorialTab) => {
    router.push(tab === "main" ? "/tutoriais/minhainfinitygo" : `/tutoriais/minhainfinitygo?tab=${tab}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const mainTexts = os === "android" ? androidMainTexts : iosMainTexts;
  const mainImages = mainTexts.map((_, index) =>
    os === "android"
      ? `/tutoriais/minhainfinitygo/android/Screenshot_${index + 1}.webp`
      : `/tutoriais/minhainfinitygo/ios/${index + 1}.webp`,
  );

  if (activeTab !== "main") {
    const tabContent = {
      desbloqueio: {
        title: "Como fazer um desbloqueio de confiança?",
        steps: [
          {
            text: os === "android" ? "Na tela inicial, toque na opção do seu plano." : "Na tela inicial, toque na descrição do seu plano.",
            image: os === "android" ? "/tutoriais/minhainfinitygo/android/Screenshot_14.webp" : "/tutoriais/minhainfinitygo/ios/9.webp",
          },
          {
            text: 'Confira os dados do plano e toque em "Desbloquear Internet".',
            image: os === "android" ? "/tutoriais/minhainfinitygo/android/Screenshot_15.webp" : "/tutoriais/minhainfinitygo/ios/12.webp",
          },
        ],
      },
      faturas: {
        title: "Como pagar minhas faturas?",
        steps: [{
          text: 'Toque em "Faturas", na parte inferior do aplicativo. As cobranças pendentes serão exibidas abaixo do contrato.',
          image: os === "android" ? "/tutoriais/minhainfinitygo/android/Screenshot_12.webp" : "/tutoriais/minhainfinitygo/ios/10.webp",
        }],
      },
      beneficios: {
        title: "Como consultar os benefícios do plano?",
        steps: [{
          text: 'Toque em "Pra você", na parte inferior do aplicativo, para ver os benefícios incluídos e os respectivos guias.',
          image: os === "android" ? "/tutoriais/minhainfinitygo/android/Screenshot_13.webp" : "/tutoriais/minhainfinitygo/ios/11.webp",
        }],
      },
    }[activeTab];

    return (
      <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <div className="animate-fade-up mx-auto max-w-2xl">
          <TabBackButton onClick={() => selectTab("main")} />
          <h1 className="mb-10 text-4xl font-bold leading-tight">{tabContent.title}</h1>
          {tabContent.steps.map((step, index) => (
            <TutorialStep key={`${activeTab}-${os}-${index}`} number={index + 1} text={step.text} imageSrc={step.image} isLast={index === tabContent.steps.length - 1} />
          ))}
          {activeTab === "desbloqueio" ? (
            <aside className="rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-6 text-amber-900 shadow-sm dark:bg-amber-950/30 dark:text-amber-100">
              O desbloqueio dura <strong>48 horas</strong>. Caso o pagamento não seja efetuado nesse período, a conexão será bloqueada novamente.
            </aside>
          ) : null}
        </div>
      </main>
    );
  }

  const related = [
    { tab: "desbloqueio" as const, title: "Desbloqueio de confiança", description: "Libere sua conexão temporariamente.", icon: Lock },
    { tab: "faturas" as const, title: "Pagar faturas", description: "Emita boleto ou pague via Pix.", icon: CreditCard },
    { tab: "beneficios" as const, title: "Ver benefícios", description: "Consulte o que está incluído no plano.", icon: Star },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <TutorialHeader
          title="Como usar o Minha Infinity Go"
          description="Consulte seu plano, faça o desbloqueio de confiança, pague faturas e veja seus benefícios."
          device={device}
          options={["android", "ios"]}
          onDeviceChange={setDevice}
        />
        <div className="mx-auto max-w-2xl">
          {mainTexts.map((text, index) => (
            <TutorialStep key={`${os}-${index}`} number={index + 1} text={text} imageSrc={mainImages[index]} isLast={index === mainTexts.length - 1} />
          ))}
          <p className="mb-12 ml-12 text-lg font-medium">Pronto! Agora você pode utilizar as funções do aplicativo.</p>
        </div>
        <section className="animate-fade-up rounded-3xl border border-border bg-muted/30 p-6 shadow-sm md:p-8" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-6 text-center text-2xl font-bold">Outros recursos do aplicativo</h2>
          <div className="stagger-children grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map(({ tab, title, description, icon: Icon }) => (
              <button key={tab} type="button" onClick={() => selectTab(tab)} className="group rounded-2xl border border-border bg-background p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
                <Icon aria-hidden="true" className="mx-auto mb-4 text-primary transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{description}</p>
                <span className="inline-flex items-center font-medium text-primary">Ver tutorial <ChevronRight aria-hidden="true" className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default function MinhaInfinityGoTutorial() {
  return (
    <Suspense fallback={<div className="min-h-screen px-4 pt-24 text-center text-muted-foreground">Carregando tutorial...</div>}>
      <MinhaInfinityGoContent />
    </Suspense>
  );
}
