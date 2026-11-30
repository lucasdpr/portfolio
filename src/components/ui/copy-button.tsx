"use client";

import type { ReactNode } from "react";
import { copyText } from "@/lib/toast";

/** Botão que copia um texto e avisa com um toast. */
export function CopyButton({
  text,
  message,
  label,
  className = "",
  children,
}: {
  text: string;
  message: string;
  /** Rótulo acessível (o que o botão faz). */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" onClick={() => copyText(text, message)} aria-label={label} className={className}>
      {children}
    </button>
  );
}
