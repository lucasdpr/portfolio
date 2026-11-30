import type { ReactNode } from "react";

/** Moldura de janela de navegador (barra com os três pontos e o endereço). */
export function BrowserFrame({ url, right, children, className = "" }: { url: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`window ${className}`}>
      <div className="flex h-9 items-center gap-3 border-b border-line-strong px-3.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="min-w-0 flex-1 truncate text-center font-mono text-[0.68rem] text-subtle">{url}</span>
        {right ?? <span aria-hidden="true" className="w-[42px]" />}
      </div>
      {children}
    </div>
  );
}
