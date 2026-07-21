"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialStep } from "@/components/tutorial/TutorialStep";
import { TutorialVideo } from "@/components/tutorial/TutorialVideo";
import { useDetectedDevice } from "@/hooks/useDetectedDevice";

const stepTexts = [
  "Abra o aplicativo Minha Infinity Go no celular.",
  'Digite seu e-mail e senha e toque em "Entrar".',
  'Na parte inferior do aplicativo, toque na aba "Pra você".',
  'Selecione o aplicativo "ITTV Plus".',
  'Toque na opção "Ativar ITTV Plus".',
];

export default function IttvPlusCriacaoTutorial() {
  const [device, setDevice] = useDetectedDevice("android");
  const os = device === "ios" ? "ios" : "android";
  const texts = [
    ...stepTexts,
    <span key="last">
      Pronto! Sua conta foi ativada. Toque em &quot;OK&quot; e acesse o{" "}
      <Link href="/tutoriais/ittv-plus" className="font-bold text-primary hover:underline">ITTV Plus</Link>.
    </span>,
  ];

  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/tutoriais/ittv-plus" className="group mb-8 inline-flex items-center rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
          <ArrowLeft aria-hidden="true" className="mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar ao tutorial ITTV Plus
        </Link>
        <TutorialHeader
          title="Como criar e ativar sua conta ITTV Plus"
          description="Siga os passos para ativar seu acesso e começar a assistir."
          device={device}
          options={["android", "ios"]}
          onDeviceChange={setDevice}
        />
        <div className="mx-auto max-w-2xl">
          {texts.map((text, index) => (
            <TutorialStep
              key={`${os}-${index}`}
              number={index + 1}
              text={text}
              imageSrc={`/tutoriais/ittv-plus-criacao/${os}/${index + 1}.webp`}
              isLast={index === texts.length - 1}
            />
          ))}
          <TutorialVideo
            src={`/tutoriais/ittv-plus-criacao/${os}/ittv-criacao-${os}.mp4`}
            title={`Tutorial em vídeo (${os === "android" ? "Android" : "iOS"})`}
          />
        </div>
      </div>
    </main>
  );
}
