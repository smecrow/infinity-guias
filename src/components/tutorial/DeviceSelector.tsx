"use client";

import { Apple, Monitor, Smartphone } from "lucide-react";

export type DeviceKind = "pc" | "android" | "ios";

const labels: Record<DeviceKind, string> = {
  pc: "PC",
  android: "Android",
  ios: "iOS",
};

const icons = {
  pc: Monitor,
  android: Smartphone,
  ios: Apple,
};

export function DeviceSelector({
  value,
  options,
  onChange,
}: {
  value: DeviceKind;
  options: DeviceKind[];
  onChange: (device: DeviceKind) => void;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Sistema do aparelho">
      {options.map((option) => {
        const Icon = icons[option];
        const selected = value === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={selected}
            className={`flex min-w-32 flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition-all duration-300 sm:flex-none ${
              selected
                ? "scale-[1.03] bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "bg-muted text-muted-foreground hover:-translate-y-0.5 hover:bg-muted/80 hover:text-foreground hover:shadow-md"
            }`}
          >
            <Icon aria-hidden="true" size={19} />
            {labels[option]}
          </button>
        );
      })}
    </div>
  );
}
