"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Evita erro de hidratação garantindo que o componente só renderize no cliente
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-12 h-12" />;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        type="button"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-card shadow-lg transition-all duration-300 hover:-translate-y-1 hover:rotate-3 hover:border-primary hover:shadow-xl"
        aria-label={`Ativar tema ${resolvedTheme === "dark" ? "claro" : "escuro"}`}
      >
        {resolvedTheme === "dark" ? (
          <Sun aria-hidden="true" size={24} className="text-primary" />
        ) : (
          <Moon aria-hidden="true" size={24} className="text-primary" />
        )}
      </button>
    </div>
  );
}
