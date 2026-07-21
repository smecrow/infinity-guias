import type { Metadata } from "next";
import LandingContent from "@/components/LandingContent";

export const metadata: Metadata = {
  title: { absolute: "InfinityGO Guias" },
  description: "Tutoriais dos aplicativos e serviços oferecidos pela InfinityGO.",
};

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden pb-10 pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg className="home-ribbon-canvas" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="home-ribbon-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="0.28" stopColor="var(--primary)" stopOpacity="0.46" />
              <stop offset="0.68" stopColor="var(--primary)" stopOpacity="0.31" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
            <filter id="home-ribbon-blur" x="-30%" y="-50%" width="160%" height="200%">
              <feGaussianBlur stdDeviation="32" />
            </filter>
          </defs>

          <g className="home-ribbon-glow" filter="url(#home-ribbon-blur)">
            <path d="M-140 170 C 180 5 410 390 735 215 S 1190 35 1580 260" />
            <path d="M-120 565 C 245 310 515 735 870 485 S 1260 290 1580 540" />
          </g>

          <g className="home-ribbon-lines">
            <path d="M-140 145 C 190 -15 420 365 745 190 S 1200 15 1580 235" />
            <path d="M-140 190 C 175 35 400 420 725 240 S 1175 60 1580 280" />
            <path d="M-120 535 C 230 285 505 700 850 455 S 1240 265 1580 510" />
            <path d="M-120 590 C 260 340 530 770 890 515 S 1285 320 1580 570" />
          </g>

          <g className="home-ribbon-highlights">
            <path d="M-100 370 C 275 150 520 585 835 350 S 1220 175 1540 390" />
            <path d="M-80 405 C 300 205 535 620 860 390 S 1240 225 1540 425" />
          </g>
        </svg>
      </div>
      <div className="relative z-10">
        <LandingContent />
      </div>
    </main>
  );
}
