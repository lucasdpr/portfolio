"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "@phosphor-icons/react";

const noopSubscribe = () => () => {};

/** Troca para um tema; com View Transitions, o novo tema se espalha num círculo a partir do botão. */
export function switchTheme(next: "light" | "dark", setTheme: (theme: string) => void, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Durante a troca, nada faz transição de cor (cada botão mudaria no seu tempo).
  root.classList.add("theme-switching");
  // Aplica na hora (o next-themes só aplicaria num efeito, depois da foto).
  const apply = () => {
    root.classList.toggle("dark", next === "dark");
    root.classList.toggle("light", next === "light");
    root.style.colorScheme = next;
    setTheme(next);
  };
  if (typeof document.startViewTransition !== "function" || reduce) {
    apply();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
    return;
  }
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.classList.add("theme-vt");
  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 560, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  transition.finished.finally(() => root.classList.remove("theme-vt", "theme-switching"));
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // O servidor não sabe o tema salvo no navegador: até montar, só reserva o espaço.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  if (!mounted) return <span aria-hidden="true" className="block size-9" />;

  const isDark = resolvedTheme === "dark";

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    switchTheme(isDark ? "light" : "dark", setTheme, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      className="flex size-9 items-center justify-center rounded-[9px] text-muted transition-colors hover:bg-surface-2 hover:text-fg"
    >
      {isDark ? <Sun size={17} weight="bold" /> : <Moon size={17} weight="bold" />}
    </button>
  );
}
