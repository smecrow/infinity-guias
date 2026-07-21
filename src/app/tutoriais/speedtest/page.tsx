"use client";

import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { TutorialHeader } from "@/components/tutorial/TutorialHeader";
import { TutorialStep } from "@/components/tutorial/TutorialStep";
import { useDetectedDevice } from "@/hooks/useDetectedDevice";

type Step = { text: ReactNode; imageSrc: string };

const pcSteps: Step[] = [
  { text: "Para fazer o teste de velocidade no computador, conecte o aparelho via cabo ou na rede Wi-Fi 5 GHz.", imageSrc: "/tutoriais/speedtest/pc/1.webp" },
  {
    text: (
      <span>
        Acesse o site{" "}
        <a href="https://www.speedtest.net/pt" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">
          speedtest.net/pt
        </a>{" "}
        e confirme que o servidor selecionado é &quot;InfinityGO Telecom&quot;. Caso não seja, escolha &quot;Mudar de servidor&quot; e selecione-o.
      </span>
    ),
    imageSrc: "/tutoriais/speedtest/pc/2.webp",
  },
  { text: 'Clique no botão "Iniciar" e aguarde a finalização do teste.', imageSrc: "/tutoriais/speedtest/pc/3.webp" },
  { text: "Pronto! O resultado será exibido na tela.", imageSrc: "/tutoriais/speedtest/pc/4.webp" },
];

const androidTexts = [
  "Abra a loja de aplicativos do seu celular (Play Store).",
  'Toque na opção "Pesquisa" no canto inferior direito.',
  "Toque na barra de pesquisa.",
  'Pesquise por "Ookla".',
  'Instale o aplicativo "Speedtest por Ookla".',
  'Após instalar, toque em "Abrir".',
  'Toque em "Avançar".',
  'Selecione a localização como "Exato" e toque em "Continuar".',
  'Toque em "Não permitir".',
  'Toque em "Continue".',
  'Arraste a barra inferior para cima e confirme que o servidor selecionado é "InfinityGO Telecom". Caso não seja, toque em "Alterar servidor de teste" e selecione-o.',
  'Toque em "Iniciar" e aguarde o teste finalizar.',
  "Pronto! O resultado será exibido na tela.",
];

const iosTexts = [
  "Abra a loja de aplicativos do seu celular (App Store).",
  'Toque em "Buscar" no canto inferior direito e depois na barra de pesquisa.',
  'Pesquise por "Ookla" e instale o aplicativo "Speedtest - Teste de Velocidade".',
  'Após instalar, toque em "Abrir".',
  'Toque em "Avançar".',
  'Toque em "Continuar" e, quando solicitado, em "Permitir Durante o Uso do App".',
  'Toque em "Continuar".',
  'Selecione "Pedir ao App para Não Rastrear".',
  'Toque em "Aceitar cookies" no canto inferior da tela.',
  'Arraste a barra inferior para cima e confirme que o servidor selecionado é "InfinityGO Telecom". Caso não seja, toque em "Alterar servidor de teste" e selecione-o.',
  'Toque em "Iniciar" e aguarde o teste finalizar.',
  'Selecione a opção "Permitir".',
  "Pronto! O resultado será exibido na tela.",
];

const androidSteps = androidTexts.map((text, index) => ({ text, imageSrc: `/tutoriais/speedtest/android/${index + 1}.webp` }));
const iosSteps = iosTexts.map((text, index) => ({ text, imageSrc: `/tutoriais/speedtest/ios/${index + 1}.webp` }));

function ObservationCard() {
  return (
    <aside className="animate-fade-up mt-12 rounded-2xl border-l-4 border-amber-500 bg-amber-50 p-6 shadow-sm dark:bg-amber-950/30">
      <div className="flex items-start gap-4">
        <Info aria-hidden="true" className="shrink-0 text-amber-600 dark:text-amber-400" size={24} />
        <div>
          <h2 className="mb-1 font-bold text-amber-900 dark:text-amber-100">Observação importante</h2>
          <p className="text-sm leading-relaxed text-amber-800 dark:text-amber-200">
            O resultado pode variar conforme o aparelho, a distância do roteador e as interferências na rede, por isso nem sempre representa a velocidade máxima da conexão.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default function SpeedtestTutorial() {
  const [device, setDevice] = useDetectedDevice("pc", true);
  const steps = device === "pc" ? pcSteps : device === "android" ? androidSteps : iosSteps;

  return (
    <main className="min-h-screen px-4 pb-20 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <TutorialHeader
          title="Como fazer o teste de velocidade"
          description="Aprenda a medir sua conexão corretamente no computador ou celular."
          device={device}
          options={["pc", "android", "ios"]}
          onDeviceChange={setDevice}
        />
        <div className={device === "pc" ? "mx-auto max-w-4xl" : "mx-auto max-w-2xl"}>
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
          <ObservationCard />
        </div>
      </div>
    </main>
  );
}
