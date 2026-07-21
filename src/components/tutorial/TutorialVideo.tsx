import { Play } from "lucide-react";

export function TutorialVideo({ src, title }: { src: string; title: string }) {
  return (
    <section className="animate-fade-up mt-16 rounded-3xl border border-border bg-muted/30 p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Play aria-hidden="true" size={20} />
        </div>
        <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
      </div>
      <div className="mx-auto max-w-80 overflow-hidden rounded-2xl border border-border bg-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <video
          controls
          preload="none"
          className="block h-auto w-full"
          poster="/icon.svg"
          aria-label={title}
        >
          <source src={src} type="video/mp4" />
          Seu navegador não suporta vídeos.
        </video>
      </div>
    </section>
  );
}
