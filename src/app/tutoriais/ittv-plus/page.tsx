"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { HelpCircle, Info, MessageCircle, UserPlus } from "lucide-react";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialStep } from "@/components/tutorial/TutorialStep";
import { TutorialVideo } from "@/components/tutorial/TutorialVideo";
import { useDetectedDevice } from "@/hooks/useDetectedDevice";

type Step = { text: ReactNode; imageSrc: string };

const pcSteps: Step[] = [
  {
    text: (
      <span>
        Acesse{" "}
        <a href="https://tv.ittv.com.br" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">
          tv.ittv.com.br
        </a>
        , informe o e-mail e a senha cadastrados no aplicativo{" "}
        <Link href="/tutoriais/minhainfinitygo" className="font-bold text-primary hover:underline">Minha Infinity Go</Link>
        {" "}e clique em &quot;Entrar&quot;.
      </span>
    ),
    imageSrc: "/tutoriais/ittv-plus/pc/2.webp",
  },
  { text: "Após entrar, você poderá assistir canais ao vivo, séries e filmes diretamente pelo site.", imageSrc: "/tutoriais/ittv-plus/pc/3.webp" },
];

const mobileTexts = [
  "Abra a loja de aplicativos do seu celular.",
  'Toque em "Pesquisa" e depois na barra de pesquisa.',
  'Digite "ITTV Plus".',
  'Quando o aplicativo aparecer, toque em "Instalar" ou "Obter".',
  'Após a instalação, toque em "Abrir".',
  "Entre usando o mesmo e-mail e senha do aplicativo Minha Infinity Go.",
  "Pronto! Agora você pode assistir canais ao vivo, séries e filmes no ITTV Plus.",
];

function AccountNotice() {
  return (
    <aside className="animate-fade-up mb-10 rounded-2xl border border-border bg-muted/50 p-5 text-center shadow-sm">
      Ainda não ativou seu acesso?{" "}
      <Link href="/tutoriais/ittv-plus/criacao" className="font-bold text-primary hover:underline">
        Veja como criar e ativar a conta
      </Link>.
    </aside>
  );
}

const helpItems = [
  { href: "/tutoriais/ittv-plus/criacao", title: "Criar e ativar conta", description: "Ative seu acesso ao ITTV Plus.", icon: UserPlus },
  { href: "/contato", title: "Suporte técnico", description: "Fale com a equipe da InfinityGO.", icon: MessageCircle },
  { href: "/tutoriais/minhainfinitygo", title: "Minha Infinity Go", description: "Gerencie sua conta e suas faturas.", icon: Info },
];

export default function IttvPlusTutorial() {
  const [device, setDevice] = useDetectedDevice("pc", true);
  const os = device === "ios" ? "ios" : "android";
  const steps = device === "pc"
    ? pcSteps
    : mobileTexts.map((text, index) => ({ text, imageSrc: `/tutoriais/ittv-plus/${os}/${index + 1}.webp` }));

  return (
    <main className="min-h-screen px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <TutorialHeader
          title="Como usar o ITTV Plus"
          description="Assista seus canais favoritos pelo navegador, smartphone ou tablet."
          device={device}
          options={["pc", "android", "ios"]}
          onDeviceChange={setDevice}
        />
        <div className={device === "pc" ? "mx-auto max-w-4xl" : "mx-auto max-w-2xl"}>
          <AccountNotice />
          {steps.map((step, index) => (
            <TutorialStep
              key={`${device}-${index}`}
              number={index + 1}
              text={step.text}
              imageSrc={step.imageSrc}
              landscape={device === "pc"}
              isLast={index === steps.length - 1}
            />
          ))}
          {device !== "pc" ? (
            <TutorialVideo src={`/tutoriais/ittv-plus/${os}/ittv-${os}.mp4`} title={`Tutorial em vídeo (${os === "android" ? "Android" : "iOS"})`} />
          ) : null}
        </div>

        <section className="animate-fade-up mt-16 rounded-3xl border border-border bg-muted/30 p-6 shadow-sm md:p-8" aria-labelledby="help-title">
          <h2 id="help-title" className="mb-6 text-center text-2xl font-bold">Precisa de ajuda com algo mais?</h2>
          <div className="stagger-children grid grid-cols-1 gap-4 md:grid-cols-3">
            {helpItems.map(({ href, title, description, icon: Icon }) => (
              <Link key={href} href={href} className="group rounded-2xl border border-border bg-background p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
                <Icon aria-hidden="true" className="mx-auto mb-4 text-primary transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mb-2 font-semibold">{title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{description}</p>
                <span className="inline-flex items-center font-medium text-primary">
                  Ver opção <HelpCircle aria-hidden="true" className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
