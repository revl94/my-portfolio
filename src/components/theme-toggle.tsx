"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle({ label, title }: { label: string; title: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      className="icon-action size-11 cursor-pointer"
      aria-label={label}
      aria-pressed={isMounted ? isDark : undefined}
      title={title}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Moon className="size-[18px] dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-[18px] dark:block" aria-hidden="true" />
    </button>
  );
}
