"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";

import { Button } from "@/components/ui/button";

const themes = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    icon: Monitor,
  },
] as const;

const subscribe = () => () => {};

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <div
      role="group"
      aria-label="Appearance preferences"
      className="inline-flex items-center gap-1 rounded-lg border border-border bg-background p-1"
    >
      {themes.map(({ value, label, icon: Icon }) => (
        <Button
          className="size-11 shrink-0"
          key={value}
          type="button"
          size="icon"
          variant={mounted && theme === value ? "secondary" : "ghost"}
          disabled={!mounted}
          aria-label={`${label} appearance`}
          aria-pressed={mounted && theme === value}
          title={`${label} appearance`}
          onClick={() => setTheme(value)}
        >
          <Icon className="size-4" aria-hidden="true" />
        </Button>
      ))}
    </div>
  );
}
