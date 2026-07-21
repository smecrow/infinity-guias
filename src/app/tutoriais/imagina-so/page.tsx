"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialStep } from "@/components/tutorial/TutorialStep";
import { useDetectedDevice } from "@/hooks/useDetectedDevice";

const commonTexts = [
  "Abra a loja de aplicativos do seu telefone.",
  "Toque na barra de pesquisa.",
  'Pesquise pelo aplicativo "Imagina Só".',
  "Instale o aplicativo.",
  'Toque em "Próximo" e, em seguida, em "Continuar".',
  'Toque em "Entrar ou cadastrar-se", no canto inferior da tela.',
];

const iosTexts = [
  ...commonTexts,
  "Digite o código informado. No exemplo da imagem, o código é 2, 3, 6.",
  'Toque em "Entrar com parceiro".',
  'Digite o número de telefone cadastrado na InfinityGO e toque em "Continuar".',
  'Insira o código enviado por SMS e toque em "Continuar".',
  'Toque em "Confirmar".',
  "Pronto! Agora você pode utilizar o aplicativo Imagina Só.",
];

const androidTexts = [
  ...commonTexts,
  "Digite o código informado. No exemplo da imagem, o código é 8, 7, 6.",
  'Toque em "Entrar com parceiro".',
  'Digite o número de telefone cadastrado na InfinityGO e toque em "Continuar".',
  'Insira o código enviado por SMS e toque em "Continuar".',
  "Pronto! Agora você pode utilizar o aplicativo Imagina Só.",
];

export default function ImaginaSoTutorial() {
  const [device, setDevice] = useDetectedDevice("ios");
  const texts = device === "ios" ? iosTexts : androidTexts;

  return (
    <main className="min-h-screen overflow-x-hidden px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="group mb-8 inline-flex items-center rounded-full px-3 py-2 text-muted-foreground transition-colors hover:bg-muted hover:text-primary">
          <ArrowLeft aria-hidden="true" className="mr-2 transition-transform group-hover:-translate-x-1" />
          Voltar ao início
        </Link>
        <TutorialHeader
          title="Como usar o Imagina Só"
          description="Instale o aplicativo, entre com o parceiro InfinityGO e acesse sua conta pelo celular."
          device={device}
          options={["ios", "android"]}
          onDeviceChange={setDevice}
        />
        <div className="mx-auto max-w-2xl">
          {texts.map((text, index) => {
            return (
              <TutorialStep
                key={`${device}-${index}`}
                number={index + 1}
                text={text}
                imageSrc={`/tutoriais/imagina-so/${device}/${index + 1}.webp`}
                isLast={index === texts.length - 1}
              />
            );
          })}
        </div>
      </div>
    </main>
  );
}
