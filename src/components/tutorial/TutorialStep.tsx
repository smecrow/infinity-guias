import Image from "next/image";
import type { ReactNode } from "react";

export function TutorialStep({
  number,
  text,
  imageSrc,
  isLast = false,
  landscape = false,
}: {
  number: number;
  text: ReactNode;
  imageSrc?: string;
  isLast?: boolean;
  landscape?: boolean;
}) {
  return (
    <article
      className={`animate-fade-up relative mb-12 ml-4 pl-8 ${isLast ? "" : "border-l-2 border-primary/20 pb-4"}`}
    >
      <div
        aria-hidden="true"
        className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-300 hover:scale-110"
      >
        {number}
      </div>
      <div className="mb-6 text-base font-medium leading-relaxed text-foreground/90 md:text-lg">{text}</div>
      {imageSrc ? (
        <div className={`group overflow-hidden rounded-2xl border border-border bg-muted/30 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl ${landscape ? "max-w-full" : "max-w-80"}`}>
          <Image
            src={imageSrc}
            alt={`Captura de tela do passo ${number}`}
            width={landscape ? 800 : 320}
            height={landscape ? 450 : 640}
            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
            loading={number === 1 ? "eager" : "lazy"}
          />
        </div>
      ) : null}
    </article>
  );
}
